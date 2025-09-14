
            
const cartIcon = document.querySelector('.cart-icon');
const cartTab = document.querySelector('.cart-tab');
const closeBtn = document.querySelector('.close-btn');
const cardList = document.querySelector('.card-list'); 
const cartList = document.querySelector(".cart-list");
const cartTotal = document.querySelector(".cart-total");
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');


hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('mobile-menu-active');
});


cartIcon.addEventListener('click', () => {
    cartTab.classList.add('cart-tab-active');
});

// Close the cart tab
closeBtn.addEventListener('click', () => {
    cartTab.classList.remove('cart-tab-active');
});

// Products data
const products = [
    { id: 1, name: "double beef burger", price: "$200", image: "images/burger.png" },
    { id: 2, name: "vizze pizza", price: "$10.99", image: "images/pizza.png" },
    { id: 3, name: "fried chicken", price: "$10.9", image: "images/fried-chicken.png" },
    { id: 4, name: "sandwich", price: "$10.9", image: "images/sandwich.png" },
    { id: 5, name: "spaghetti", price: "$10.9", image: "images/spaghetti.png" },
    { id: 6, name: "spring roll", price: "$10.9", image: "images/spring-roll.png" },
    { id: 7, name: "fried chicken", price: "$10.9", image: "images/fried-chicken.png" },
    { id: 8, name: "pizza", price: "$10.9", image: "images/pizza.png" }
];

// Show products
function showProducts() {
    cardList.innerHTML = '';
    products.forEach(product => {
        const orderCard = document.createElement('div');
        orderCard.classList.add('order-card');
        orderCard.innerHTML = `
            <div class="card-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <h4>${product.name}</h4>
            <h4 class="price">${product.price}</h4>
            <a class="btn card-btn" href="#">Add To Cart</a>
        `;
        cardList.appendChild(orderCard);

        const cardbtn = orderCard.querySelector(".card-btn");
        cardbtn.addEventListener("click", (e) => {
            e.preventDefault();
            addToCart(product);
        });
    });
}

// Add item to cart
function addToCart(product) {
    const cartItem = document.createElement("div");
    cartItem.classList.add("item");
    cartItem.innerHTML = `
        <div class="item-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div>
            <h4>${product.name}</h4>
            <h4 class="item-total">${product.price}</h4>
        </div>
        <div class="flex">
            <a class="quantity-btn minus-btn"><i class="fa-solid fa-minus"></i></a>
            <h4 class="quantity-value">1</h4>
            <a class="quantity-btn plus-btn"><i class="fa-solid fa-plus"></i></a>
        </div>
    `;

    cartList.appendChild(cartItem);

    const minusBtn = cartItem.querySelector('.minus-btn');
    const plusBtn = cartItem.querySelector('.plus-btn');
    const quantityValue = cartItem.querySelector('.quantity-value');
    const itemTotal = cartItem.querySelector('.item-total');
    let quantity = 1;
    const price = parseFloat(product.price.replace('$', ''));

    function updateItemTotal() {
        const total = (price * quantity).toFixed(2);
        itemTotal.textContent = `$${total}`;
        updateCartTotal();
    }

    minusBtn.addEventListener('click', () => {
        if (quantity > 1) {
            quantity--;
            quantityValue.textContent = quantity;
            updateItemTotal();
        }
    });

    plusBtn.addEventListener('click', () => {
        quantity++;
        quantityValue.textContent = quantity;
        updateItemTotal();
    });

    updateCartTotal();
}

// Update total price of cart
function updateCartTotal() {
    let total = 0;
    const items = cartList.querySelectorAll('.item');
    items.forEach(item => {
        const itemTotal = item.querySelector('.item-total').textContent;
        const amount = parseFloat(itemTotal.replace('$', ''));
        total += amount;
    });
    cartTotal.textContent = `$${total.toFixed(2)}`;
}


document.addEventListener('DOMContentLoaded', () => {
    showProducts();
});
