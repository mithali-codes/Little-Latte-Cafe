
// LITTLE LATTE - JAVASCRIPT

// 1. PRODUCT DATA

const products = [
    {
        id: 1,
        name: "Classic Cappuccino",
        price: 149,
        category: "hot",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600",
        description: "Espresso, steamed milk & soft foam."
    },
    {
        id: 2,
        name: "Vanilla Latte",
        price: 169,
        category: "hot",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600",
        description: "Smooth latte with sweet vanilla."
    },
    {
        id: 3,
        name: "Iced Caramel Coffee",
        price: 189,
        category: "cold",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600",
        description: "Chilled coffee with caramel."
    },
    {
        id: 4,
        name: "Chocolate Mocha",
        price: 179,
        category: "hot",
        image: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=600",
        description: "Rich espresso with chocolate."
    },
    {
        id: 5,
        name: "Cold Brew",
        price: 199,
        category: "cold",
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600",
        description: "Slow brewed, smooth and refreshing."
    },
    {
        id: 6,
        name: "Hazelnut Special",
        price: 219,
        category: "special",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600",
        description: "Our signature hazelnut coffee."
    }
];


// 2. GET HTML ELEMENTS

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const noProducts = document.getElementById("noProducts");

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");


// 3. LOAD CART FROM LOCAL STORAGE

let cart = JSON.parse(localStorage.getItem("littleLatteCart")) || [];

let currentCategory = "all";


// 4. DISPLAY PRODUCTS

function displayProducts() {

    const searchText = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(product => {

        const matchCategory =
            currentCategory === "all" ||
            product.category === currentCategory;

        const matchSearch =
            product.name.toLowerCase().includes(searchText);

        return matchCategory && matchSearch;

    });

    productGrid.innerHTML = "";

    noProducts.hidden = filteredProducts.length !== 0;

    filteredProducts.forEach(product => {

        productGrid.innerHTML += `

            <div class="product-card">

                <div class="product-image">

                    <img src="${product.image}"
                    alt="${product.name}" loading="lazy">

                </div>

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p>${product.description}</p>

                    <div class="product-bottom">

                        <span class="price">₹${product.price}</span>

                        <button class="add-btn"
                        onclick="addToCart(${product.id})">

                            <i class="fa-solid fa-plus"></i>
                            Add to bag

                        </button>

                    </div>

                </div>

            </div>

        `;

    });

}


// 5. CATEGORY FILTER

document.querySelectorAll(".filter").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelector(".filter.active")
            .classList.remove("active");

        button.classList.add("active");

        currentCategory = button.dataset.category;

        displayProducts();

    });

});


// 6. SEARCH COFFEE

searchInput.addEventListener("input", displayProducts);


// 7. SAVE CART

function saveCart() {

    localStorage.setItem(
        "littleLatteCart",
        JSON.stringify(cart)
    );

}


// 8. ADD TO CART

function addToCart(id) {

    const product = products.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

}


// 9. UPDATE CART

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your bag is waiting for some coffee ♡
            </p>
        `;

    }

    cart.forEach(item => {

        total += item.price * item.quantity;

        count += item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <div>

                    <h4>${item.name}</h4>

                    <p>₹${item.price} each</p>

                    <div class="quantity-controls">

                        <button onclick="changeQuantity(${item.id}, -1)">−</button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${item.id}, 1)">+</button>

                    </div>

                </div>

                <button class="remove-btn"
                onclick="removeItem(${item.id})"
                aria-label="Remove ${item.name}">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </div>

        `;

    });

    cartCount.innerText = count;

    cartTotal.innerText = total;

    saveCart();

}


// 10. CHANGE QUANTITY

function changeQuantity(id, change) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        removeItem(id);

    } else {

        updateCart();

    }

}


// 11. REMOVE ITEM

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();

}


// 12. OPEN CART

function openCart() {

    cartPanel.classList.add("open");

    overlay.classList.add("show");

}

function closeCart() {

    cartPanel.classList.remove("open");

    overlay.classList.remove("show");

}

document.getElementById("cartOpen")
    .addEventListener("click", openCart);

document.getElementById("cartClose")
    .addEventListener("click", closeCart);

overlay.addEventListener("click", closeCart);


// 13. ORDER CONFIRMATION

const orderModal = document.getElementById("orderModal");

document.getElementById("checkoutBtn")
    .addEventListener("click", () => {

        if (cart.length === 0) {

            alert("Your coffee bag is empty!");

            return;

        }

        closeCart();

        orderModal.classList.add("show");

        cart = [];

        updateCart();

    });

document.getElementById("modalClose")
    .addEventListener("click", () => {

        orderModal.classList.remove("show");

    });

document.getElementById("continueBtn")
    .addEventListener("click", () => {

        orderModal.classList.remove("show");

    });


// 14. MOBILE NAVBAR

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    icon.classList.toggle("fa-bars");

    icon.classList.toggle("fa-xmark");

});

document.querySelectorAll("#navLinks a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.querySelector("i").className = "fa-solid fa-bars";

    });

});


// 15. NEWSLETTER

document.getElementById("newsletterForm")
    .addEventListener("submit", (event) => {

        event.preventDefault();

        const email = document.getElementById("emailInput").value;

        document.getElementById("newsletterMessage").innerText =
            "Thank you! Stay connected with little latte. ♡";

        event.target.reset();

    });


// 16. INITIALIZE WEBSITE

displayProducts();

updateCart();
