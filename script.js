// Sample product data
const products = [
    {
        id: 1,
        name: "Headphones",
        price: 1200,
        category: "electronics",
        img: "assets/headphone.jpeg"
    },
    { 
        id: 2, 
        name: "Smart Watch", 
        price: 2500, 
        category: "electronics", 
        img: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600"
    },
    { 
        id: 3, 
        name: "T-Shirt", 
        price: 500, 
        category: "clothing", 
        img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
        id: 4,
        name: "Jeans",
        price: 900,
        category: "clothing",
        img: "assets/jeans.jpeg"
    },
    {
        id: 5,
        name: "Novel Book",
        price: 300,
        category: "books",
        img: "assets/novel.jpeg"
    },
    { 
        id: 6, 
        name: "Science Fiction Book", 
        price: 450, 
        category: "books", 
        img: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600"
    },
    {
        id: 7,
        name: "Office Chair",
        price: 3500,
        category: "furniture",
        img: "assets/office-chair.webp"
    },
    {
        id: 8,
        name: "Dining Table",
        price: 8000,
        category: "furniture",
        img: "assets/dining table.jpeg"
    },
    {
        id: 9,
        name: "Bluetooth Speaker",
        price: 1500,
        category: "electronics",
        img: "assets/speaker.webp"
    },
    {
        id: 10,
        name: "Jacket",
        price: 2000,
        category: "clothing",
        img: "assets/jacket.webp"
    },
    { 
        id: 11, 
        name: "Cookbook", 
        price: 350, 
        category: "books", 
        img: "assets/cookbook.jpeg"
    },
    {
        id: 12,
        name: "Bookshelf",
        price: 4500,
        category: "furniture",
        img: "assets/bookshelf.webp"
    }
];

let cart = [];
let wishlist = [];

// Current visible list (for sorting + filtering)
let filteredProducts = [...products];

// Render products
function renderProducts(list) {
    const container = document.getElementById("productList");
    container.innerHTML = "";

    list.forEach(p => {
        const item = document.createElement("div");
        item.className = "product-card";

        item.innerHTML = `
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
            <button onclick="addToWishlist(${p.id})">Wishlist</button>
        `;

        container.appendChild(item);
    });
}

renderProducts(products);


// CART SYSTEM
function addToCart(id) {
    cart.push(products.find(p => p.id === id));
    updateCartDisplay();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartDisplay();
}

function updateCartDisplay() {
    const list = document.getElementById("cartItems");
    const totalElem = document.getElementById("cartTotal");

    list.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        list.innerHTML += `
            <li>
                ${item.name} - ₹${item.price}
                <button onclick="removeFromCart(${index})">Remove</button>
            </li>
        `;
    });

    totalElem.textContent = total;
    document.getElementById("cartCount").textContent = cart.length;
}

document.getElementById("openCart").onclick = () => {
    document.getElementById("cartModal").style.display = "flex";
    updateCartDisplay();
};

document.getElementById("closeCart").onclick = () => {
    document.getElementById("cartModal").style.display = "none";
};



// WISHLIST SYSTEM
function addToWishlist(id) {
    if (!wishlist.includes(id)) {
        wishlist.push(id);
    }
    updateWishlistDisplay();
}

function removeFromWishlist(id) {
    wishlist = wishlist.filter(itemId => itemId !== id);
    updateWishlistDisplay();
}

function updateWishlistDisplay() {
    const list = document.getElementById("wishlistItems");
    list.innerHTML = "";

    wishlist.forEach(id => {
        const p = products.find(x => x.id === id);

        list.innerHTML += `
            <li>
                ${p.name} - ₹${p.price}
                <button onclick="removeFromWishlist(${p.id})">Remove</button>
            </li>
        `;
    });
}

document.getElementById("openWishlist").onclick = () => {
    document.getElementById("wishlistModal").style.display = "flex";
    updateWishlistDisplay();
};

document.getElementById("closeWishlist").onclick = () => {
    document.getElementById("wishlistModal").style.display = "none";
};



// FILTER
document.getElementById("filterCategory").onchange = (e) => {
    const category = e.target.value;

    if (category === "all") {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(p => p.category === category);
    }

    applySort(); // sorting should remain active
};


// SORT
document.getElementById("sortProducts").onchange = () => {
    applySort();
};


// Combined sorting function (works with filtering)
function applySort() {
    const sortValue = document.getElementById("sortProducts").value;
    let sorted = [...filteredProducts];

    if (sortValue === "priceLow") {
        sorted.sort((a, b) => a.price - b.price);
    }
    if (sortValue === "priceHigh") {
        sorted.sort((a, b) => b.price - a.price);
    }

    renderProducts(sorted);
}
