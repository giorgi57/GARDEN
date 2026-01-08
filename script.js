// 1. ყვავილების ბაზა
const flowers = [
    { id: 1, name: "წითელი ვარდები", price: 60, img: "images/1.jpg" },
    { id: 2, name: "თეთრი ლილიები", price: 45, img: "images/1.jpg" },
    { id: 3, name: "ეგზოტიკური მიქსი", price: 95, img: "images/1.jpg" },
    { id: 4, name: "მზიანი ტიტები", price: 35, img: "images/1.jpg" },
    { id: 5, name: "ლურჯი ჰორტენზია", price: 70, img: "images/1.jpg" },
    { id: 6, name: "მწვანე ოაზისი", price: 50, img: "images/1.jpg" },
    { id: 7, name: "მწვანე ოაზისი", price: 50, img: "images/1.jpg" },
    { id: 7, name: "მწვანე ოაზისი", price: 50, img: "images/1.jpg" },
];

let cart = [];

// 2. გამოტანა საიტზე
const productGrid = document.getElementById('flower-list');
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

// 3. კალათის ლოგიკა
function addToCart(id) {
    const selected = flowers.find(f => f.id === id);
    cart.push(selected);
    document.getElementById('count').innerText = cart.length;
}

// 4. კალათის ფანჯრის მართვა
const cartModal = document.getElementById('cart-modal');
document.getElementById('cart-icon').onclick = () => {
    cartModal.style.display = 'flex';
    renderCart();
};
document.querySelector('.close-cart').onclick = () => cartModal.style.display = 'none';

function renderCart() {
    const container = document.getElementById('cart-items');
    const totalSpan = document.getElementById('total-price');
    container.innerHTML = "";
    let total = 0;

    cart.forEach((item, i) => {
        total += item.price;
        container.innerHTML += `<p style="margin-bottom:8px;">${i+1}. ${item.name} - ${item.price} ₾</p>`;
    });
    totalSpan.innerText = total;
}

// 5. WhatsApp შეკვეთა
function sendOrder() {
    if (cart.length === 0) return alert("კალათა ცარიელია!");
    
    const phone = "995555123456"; // <-- ჩაწერე შენი ნომერი
    let text = "გამარჯობა, მსურს შევუკვეთო:%0A%0A";
    
    cart.forEach((item, i) => {
        text += `${i+1}. *${item.name}* (${item.price} ₾)%0A🖼️ ფოტო: ${item.img}%0A%0A`;
    });

    const total = cart.reduce((s, f) => s + f.price, 0);
    text += `*საერთო ჯამი: ${total} ლარი*`;
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
}

// 6. ფოტოს გადიდება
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