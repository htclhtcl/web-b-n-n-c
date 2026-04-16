const data = {
    traSua: [
        { name: "Trà Sữa Truyền Thống", price: "20.000đ", img: "chanchau.jpg" },
        { name: "Trà Sữa Thái Xanh", price: "22.000đ", img: "Trathaixanh.jpg" },
        { name: "Sữa Tươi Trân Châu Đường Đen", price: "25.000đ", img: "https://images.unsplash.com/photo-1553881781-4c55163dc5fd?w=400" }
    ],
    traTraiCay: [
        { name: "Trà Chanh Giã Tay", price: "15.000đ", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400" },
        { name: "Trà Đào Miếng", price: "20.000đ", img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400" },
        { name: "Trà Dâu Đông Du", price: "20.000đ", img: "tradau.jpg" }
    ]
};

let cart = [];

function render() {
    const renderSection = (items, elementId) => {
        document.getElementById(elementId).innerHTML = items.map(item => `
            <div class="item-card">
                <img src="${item.img}" alt="${item.name}">
                <div class="item-info">
                    <h3>${item.name}</h3>
                    <span class="item-price">${item.price}</span>
                    <button class="btn-add" onclick="addToCart('${item.name}', this)">Chọn ngay</button>
                </div>
            </div>
        `).join('');
    };
    renderSection(data.traSua, 'list-tra-sua');
    renderSection(data.traTraiCay, 'list-tra-trai-cay');
}

function addToCart(name, btn) {
    const index = cart.indexOf(name);
    if (index > -1) {
        cart.splice(index, 1);
        btn.innerText = "Chọn ngay";
        btn.classList.remove('selected');
    } else {
        cart.push(name);
        btn.innerText = "Đã chọn ✓";
        btn.classList.add('selected');
    }
    document.getElementById('btn-checkout').innerText = `Xem đơn hàng (${cart.length} món)`;
}

function checkout() {
    if (cart.length === 0) return alert("Bạn chưa chọn món nào cả!");
    
    // Giữ nguyên link form bạn đã để trong code
    const baseUrl = "https://docs.google.com/forms/d/e/1FAIpQLSfIElAp9yZumGJLgwseQxtTaSqoF2Hr-RPP4U1wgcRVlYqb7g/viewform";
    const entryID = "entry.123456789"; 
    
    const listItems = cart.join(", ");
    const finalUrl = `${baseUrl}?embedded=true&${entryID}=${encodeURIComponent(listItems)}`;
    
    const formIframe = document.getElementById('google-form');
    const formBox = document.getElementById('form-container');
    
    formIframe.src = finalUrl;
    formBox.style.display = 'block';
    formBox.scrollIntoView({ behavior: 'smooth' });
}

render();