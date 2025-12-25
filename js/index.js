const products = [
    { id: 1, name: "Белая футболка", price: 1500, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_eVJ6t7b4HLHyJGGkv98FlMDPcHtnB53D5A&s" },
    { id: 2, name: "Черное худи", price: 3500, img: "https://ae04.alicdn.com/kf/S26daedda88964350b009103fb185a178t.jpg" },
    { id: 3, name: "Джинсы Classic", price: 4200, img: "https://fridaywear.ru/upload/dev2fun.imagecompress/webp/resize_cache/iblock/27e/676_1352_1/c5s3ccyx1p5h2ebgvhpfxi26pnp28fyp.webp" },
    { id: 4, name: "Кепка Street", price: 1200, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAMMfFnJtmT1u7id08MbI3Wivb7SlbyUS2rQ&s" },
];

let cart = [];


const productsList = document.getElementById('products-list');

function displayProducts() {
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.price} сом.</p>
            <button class="btn-add" onclick="addToCart(${product.id})">В корзину</button>
        `;
        productsList.appendChild(card);
    });
}


function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateCartUI();
}

function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    const cartItems = document.getElementById('cart-items');
    const totalPrice = document.getElementById('total-price');
    
    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        cartItems.innerHTML += `<p>${item.name} - ${item.price} руб. <button onclick="removeFromCart(${index})">❌</button></p>`;
    });

    totalPrice.innerText = total;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}


const modal = document.getElementById('cart-modal');
const btn = document.getElementById('cart-btn');
const span = document.getElementsByClassName('close')[0];

btn.onclick = () => modal.style.display = "block";
span.onclick = () => modal.style.display = "none";
window.onclick = (event) => { if (event.target == modal) modal.style.display = "none"; }

displayProducts();