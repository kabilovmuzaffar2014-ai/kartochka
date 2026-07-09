let totalPrice = 0;

async function fetchProducts() {
    try {
        const response = await fetch("https://fakestoreapi.com/products?limit=10");
        const products = await response.json();
        renderProducts(products);
    } catch (error) {
        console.error("Xatolik:", error);
    }
}

function renderProducts(products) {
    const productList = document.getElementById("product_list");

    products.forEach((product) => {
        const productDiv = document.createElement("div");
        productDiv.classList.add("product");

        productDiv.innerHTML = `
            <img src="${product.image}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>Narx: $${product.price}</p>
            <button onclick="addToCart(${product.price})">
                Sotib olish
            </button>
        `;

        productList.appendChild(productDiv);
    });
}

function addToCart(price) {
    totalPrice += price;
    document.getElementById("total_price").textContent = totalPrice.toFixed(2);
}

fetchProducts();


function buyProduct(btn, price) {
    if (btn.classList.contains("bought")) return;

    total += price;
    total_price.textContent = total.toFixed(2);

    btn.innerHTML = "✔ Qo'shildi";
    btn.classList.add("bought");
    btn.disabled = true;

    const card = btn.closest(".product");
    document.getElementById("product_list").prepend(card);
}