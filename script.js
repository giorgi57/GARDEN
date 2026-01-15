// 1. ყვავილების ბაზა (გასწორებული ID-ებით)
const flowers = [
    { id: 1, name: "წითელი ვარდები", price: 10, img: "images/1.jpg" },
    { id: 2, name: "თეთრი ლილიები", price: 12, img: "images/2.png" },
    { id: 3, name: "ეგზოტიკური მიქსი", price: 15, img: "images/3.jpeg" },
    { id: 4, name: "მზიანი ტიტები", price: 8, img: "images/4.jpg" },
    { id: 5, name: "ლურჯი ჰორტენზია", price: 20, img: "images/5.png" },
    { id: 6, name: "მწვანე ოაზისი", price: 18, img: "images/6.png" },
    { id: 7, name: "წითელი ვარდი", price: 10, img: "images/1.jpg" },
    { id: 8, name: "თეთრი ვარდი", price: 10, img: "images/1.jpg" },
];

// კალათის ჩატვირთვა LocalStorage-დან ან ცარიელი მასივი
let cart = JSON.parse(localStorage.getItem('flora_cart')) || [];

// 2. პროდუქტების გამოტანა საიტზე
const productGrid = document.getElementById('flower-list');

function displayProducts() {
    productGrid.innerHTML = "";
    flowers.forEach(f => {
        productGrid.innerHTML += `
            <div class="card">
                <img src="${f.img}" alt="${f.name}" onclick="zoomImg('${f.img}')">
                <div class="card-info">
                    <h3>${f.name}</h3>
                    <p>${f.price} ლარი</p>
                    <button class="buy-btn" onclick="addToCart(${f.id})">კალათაში დამატება</button>
                </div>
            </div>
        `;
    });
}

// 3. კალათის ძირითადი ფუნქციები
function addToCart(id) {
    const itemInCart = cart.find(f => f.id === id);
    
    if (itemInCart) {
        itemInCart.quantity += 1;
    } else {
        const product = flowers.find(f => f.id === id);
        cart.push({ ...product, quantity: 1 });
    }
    
    saveAndRefresh();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveAndRefresh();
}

function saveAndRefresh() {
    localStorage.setItem('flora_cart', JSON.stringify(cart));
    updateCartCount();
    if (document.getElementById('cart-modal').style.display === 'flex') {
        renderCart();
    }
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('count').innerText = totalItems;
}

// 4. კალათის ვიზუალური ნაწილი (Modal)
function renderCart() {
    const container = document.getElementById('cart-items');
    const totalSpan = document.getElementById('total-price');
    container.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = "<p style='text-align:center; padding:20px;'>კალათა ცარიელია</p>";
    }

    cart.forEach((item) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        container.innerHTML += `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid #eee; padding-bottom:8px;">
                <div style="flex:1;">
                    <strong style="font-size:14px;">${item.name}</strong><br>
                    <small>${item.price} ₾ x ${item.quantity}</small>
                </div>
                <div style="font-weight:bold;">${itemTotal} ₾</div>
                <button onclick="removeFromCart(${item.id})" style="color:#e74c3c; border:none; background:none; cursor:pointer; margin-left:15px; font-size:16px;">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>`;
    });
    totalSpan.innerText = total;
}

// 5. მოდალური ფანჯრების მართვა
const cartModal = document.getElementById('cart-modal');
document.getElementById('cart-icon').onclick = () => {
    cartModal.style.display = 'flex';
    renderCart();
};

document.querySelector('.close-cart').onclick = () => cartModal.style.display = 'none';

// 6. WhatsApp შეკვეთა
function sendOrder() {
    if (cart.length === 0) return alert("შეკვეთისთვის კალათა ცარიელია!");
    
    const phone = "995555123456"; // <-- ჩაწერე შენი რეალური ნომერი აქ
    let text = "🌿 *ახალი შეკვეთა FLORA GARDEN-დან*:%0A%0A";
    
    cart.forEach((item, i) => {
        text += `${i+1}. *${item.name}* %0A   რაოდენობა: ${item.quantity}%0A   ფასი: ${item.price * item.quantity} ₾%0A%0A`;
    });

    const total = cart.reduce((s, f) => s + (f.price * f.quantity), 0);
    text += `💰 *საერთო ჯამი: ${total} ლარი*`;
    
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
}

// 7. სურათის Zoom ფუნქცია
const zoomModal = document.getElementById('image-modal');
const largeImg = document.getElementById('img-large');
function zoomImg(src) {
    zoomModal.style.display = 'flex';
    largeImg.src = src;
}
document.querySelector('.zoom-close').onclick = () => zoomModal.style.display = 'none';

// ფანჯრების დახურვა გარეთ დაჭერით
window.onclick = (e) => {
    if (e.target == cartModal) cartModal.style.display = 'none';
    if (e.target == zoomModal) zoomModal.style.display = 'none';
};

// საწყისი ჩატვირთვა
displayProducts();
updateCartCount();