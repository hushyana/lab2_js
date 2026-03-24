// Дані з локальними SVG зображеннями
const hotOffers = [
    { id: 1, name: "Ноутбук Aero 15", price: 32999, img: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%232c3e50'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='20'%3E💻 Ноутбук%3C/text%3E%3C/svg%3E", desc: "i7, 32GB RAM, RTX 4060", discount: "-10%" },
    { id: 2, name: "Смартфон Z Pro", price: 21999, img: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%233498db'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='20'%3E📱 Смартфон%3C/text%3E%3C/svg%3E", desc: "6.7'' AMOLED, 108MP", discount: "-15%" },
    { id: 3, name: "Планшет Tab Ultra", price: 15999, img: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23e67e22'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='20'%3E📱 Планшет%3C/text%3E%3C/svg%3E", desc: "12.4'' 120Hz", discount: "-5%" }
];

const newsArray = [
    { id: 1, title: "Відкриття магазину", content: "Новий магазин у центрі міста! Запрошуємо всіх 5 квітня.", status: "important", date: "2026-03-20" },
    { id: 2, title: "Акція -20%", content: "Знижки на всі смартфони до кінця тижня!", status: "critical", date: "2026-03-18" },
    { id: 3, title: "Безкоштовна доставка", content: "При замовленні від 5000 грн доставка безкоштовна.", status: "normal", date: "2026-03-15" }
].sort((a,b) => new Date(b.date) - new Date(a.date));

let productsCatalog = [
    { id: 101, name: "MacBook Air M2", type: "ноутбук", price: 42999, img: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23555'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='18'%3E🍎 MacBook%3C/text%3E%3C/svg%3E", desc: "8GB RAM, 256GB SSD" },
    { id: 102, name: "Xiaomi Pad 6", type: "планшет", price: 11999, img: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23ff9800'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='18'%3E📱 Xiaomi Pad%3C/text%3E%3C/svg%3E", desc: "144Hz, Snapdragon 870" },
    { id: 103, name: "iPhone 15 Pro", type: "смартфон", price: 45999, img: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23999'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='18'%3E📱 iPhone%3C/text%3E%3C/svg%3E", desc: "A17 Pro, 48MP" },
    { id: 104, name: "Samsung S24", type: "смартфон", price: 38999, img: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%234285f4'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='18'%3E📱 Samsung%3C/text%3E%3C/svg%3E", desc: "AI функції" },
    { id: 105, name: "ASUS ROG", type: "ноутбук", price: 67999, img: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23000'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='red' font-size='18'%3E🎮 ROG%3C/text%3E%3C/svg%3E", desc: "i9, RTX 4080" },
    { id: 106, name: "iPad Air", type: "планшет", price: 23999, img: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23aaa'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='18'%3E🍎 iPad%3C/text%3E%3C/svg%3E", desc: "M1 чип" }
];

let cartItems = [];
let currentNewsIndex = 0;
let currentFiltered = [...productsCatalog];

function showToast(msg) {
    let toast = document.createElement('div');
    toast.className = 'toast-message';
    toast.innerText = msg;
    document.body.
    appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
}

function updateCart() {
    let count = cartItems.reduce((s,i) => s + i.quantity, 0);
    let total = cartItems.reduce((s,i) => s + i.price * i.quantity, 0);
    document.getElementById('cartCounter').innerText = count;
    document.getElementById('cartTotalPrice').innerText = total.toLocaleString();
    
    let list = document.getElementById('cartItemsList');
    if(cartItems.length === 0) {
        list.innerHTML = '<p style="text-align:center">Кошик порожній</p>';
    } else {
        list.innerHTML = cartItems.map(item => `
            <div class="cart-item">
                <span>${item.name} x${item.quantity}</span>
                <span>${(item.price * item.quantity).toLocaleString()} грн</span>
                <button class="remove-item" data-id="${item.id}">✖️</button>
            </div>
        `).join('');
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.onclick = () => {
                cartItems = cartItems.filter(i => i.id !== parseInt(btn.dataset.id));
                updateCart();
                showToast('Видалено');
            };
        });
    }
}

function addToCart(product) {
    let existing = cartItems.find(i => i.id === product.id);
    if(existing) existing.quantity++;
    else cartItems.push({ ...product, quantity: 1 });
    updateCart();
    showToast(`✅ ${product.name} додано`);
}

// Гарячі пропозиції
function renderHotOffers() {
    let grid = document.getElementById('hotOffersGrid');
    grid.innerHTML = hotOffers.map(offer => `
        <div class="card">
            <div class="card-img">
                <img src="${offer.img}" alt="${offer.name}">
                <div class="discount-badge">${offer.discount}</div>
            </div>
            <div class="card-info">
                <div class="card-title">${offer.name}</div>
                <div class="card-price">${offer.price.toLocaleString()} грн</div>
                <div class="hidden-description">${offer.desc}</div>
            </div>
        </div>
    `).join('');
    document.querySelectorAll('#hotOffersGrid .card').forEach(c => c.onclick = () => c.classList.toggle('expanded'));
}

// Новини
function renderNews() {
    let btns = document.getElementById('newsButtons');
    btns.innerHTML = newsArray.map((n, i) => `<button class="news-btn ${i === currentNewsIndex ? 'active' : ''}" data-idx="${i}">${n.title}</button>`).join('');
    document.querySelectorAll('.news-btn').forEach(b => b.onclick = () => { currentNewsIndex = parseInt(b.dataset.idx); renderNews(); });
    
    let news = newsArray[currentNewsIndex];
    let statusClass = news.status === 'normal' ? 'status-normal' : (news.status === 'important' ? 'status-important' : 'status-critical');
    document.getElementById('newsDetail').innerHTML = `
        <div class="news-item ${statusClass}">
            <h3>${news.title}</h3>
            <small>${new Date(news.date).toLocaleDateString('uk-UA')} | ${news.status === 'critical' ? 'дуже важлива' : (news.status === 'important' ? 'важлива' : 'звичайна')}</small>
            <p>${news.content}</p>
            <details><summary>Деталі</summary><p>Акція діє до кінця місяця</p></details>
        </div>
    `;
}

// Каталог
function applyFilters() {
    let type = document.getElementById('typeFilter').value;
    let min = parseInt(document.getElementById('priceMin').value) || 0;
    let max = parseInt(document.getElementById('priceMax').value) || 100000;
    let sort = document.getElementById('sortFilter').value;
    
    let filtered = productsCatalog.filter(p => (type === 'all' || p.type === type) && p.price >= min && p.price <= max);
    if(sort === 'name_asc') filtered.sort((a,b) => a.name.localeCompare(b.name));
    if(sort === 'name_desc') filtered.sort((a,b) => b.name.localeCompare(a.name));
    if(sort === 'price_asc') filtered.sort((a,b) => a.price - b.price);
    if(sort === 'price_desc') filtered.sort((a,b) => b.price - a.price);
    
    currentFiltered = filtered;
    let grid = document.
   getElementById('catalogGrid');
    if(filtered.length === 0) {
        grid.innerHTML = '<p>Товарів не знайдено</p>';
        return;
    }
    grid.innerHTML = filtered.map(p => `
        <div class="card">
            <div class="card-img"><img src="${p.img}" alt="${p.name}"></div>
            <div class="card-info">
                <div class="card-title">${p.name}</div>
                <div class="card-price">${p.price.toLocaleString()} грн</div>
                <div class="hidden-description">${p.desc}</div>
                <button class="add-to-cart" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}">🛒 В кошик</button>
            </div>
        </div>
    `).join('');
    
    document.querySelectorAll('#catalogGrid .card').forEach(c => c.onclick = (e) => { if(!e.target.classList.contains('add-to-cart')) c.classList.toggle('expanded'); });
    document.querySelectorAll('#catalogGrid .add-to-cart').forEach(btn => {
        btn.onclick = (e) => {
            e.stopPropagation();
            addToCart({ id: parseInt(btn.dataset.id), name: btn.dataset.name, price: parseInt(btn.dataset.price) });
        };
    });
}

// Навігація
function switchSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active-section'));
    document.getElementById(`${section}Section`).classList.add('active-section');
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelector(`[data-section="${section}"]`).classList.add('active');
    if(section === 'catalog') applyFilters();
    if(section === 'news') renderNews();
}

// Пошук
document.getElementById('globalSearch').oninput = () => {
    let query = document.getElementById('globalSearch').value.toLowerCase();
    if(document.getElementById('catalogSection').classList.contains('active-section')) {
        currentFiltered = productsCatalog.filter(p => p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query));
        let grid = document.getElementById('catalogGrid');
        if(currentFiltered.length === 0) grid.innerHTML = '<p>Нічого не знайдено</p>';
        else {
            grid.innerHTML = currentFiltered.map(p => `
                <div class="card">
                    <div class="card-img"><img src="${p.img}"></div>
                    <div class="card-info">
                        <div class="card-title">${p.name}</div>
                        <div class="card-price">${p.price.toLocaleString()} грн</div>
                        <div class="hidden-description">${p.desc}</div>
                        <button class="add-to-cart" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}">🛒 В кошик</button>
                    </div>
                </div>
            `).join('');
            document.querySelectorAll('#catalogGrid .add-to-cart').forEach(btn => btn.onclick = (e) => { e.stopPropagation(); addToCart({ id: parseInt(btn.dataset.id), name: btn.dataset.name, price: parseInt(btn.dataset.price) }); });
        }
    }
};

// Події
document.querySelectorAll('.nav-link').forEach(l => l.onclick = () => switchSection(l.dataset.section));
document.getElementById('applyFilters').onclick = applyFilters;
document.getElementById('openCartBtn').onclick = () => document.getElementById('cartWindow').style.display = 'flex';
document.getElementById('closeCartWindow').onclick = () => document.getElementById('cartWindow').style.display = 'none';

// Підписка
let subscribed = localStorage.getItem('subscribed') === 'true';
if(!subscribed) setTimeout(() => document.getElementById('subscribeBanner').classList.add('show'), 3000);
document.getElementById('acceptSubscribe').onclick = () => {
    localStorage.setItem('subscribed', 'true');
    document.getElementById('subscribeBanner').classList.remove('show');
    showToast('Дякуємо за підписку!');
};
document.getElementById('declineSubscribe').onclick = () => {
    document.getElementById('subscribeBanner').classList.remove('show');
    showToast('Ви відхилили');
};

// Модальне вікно
let modalShown = false;
 setTimeout(() => {
    if(modalShown) return;
    modalShown = true;
    let modal = document.getElementById('modalAd');
    let closeBtn = document.getElementById('closeModalBtn');
    let timer = document.getElementById('timerDisplay');
    modal.classList.add('show');
    let sec = 5;
    timer.innerText = sec;
    closeBtn.classList.remove('active');
    let interval = setInterval(() => {
        sec--;
        timer.innerText = sec;
        if(sec <= 0) {
            clearInterval(interval);
            closeBtn.classList.add('active');
        }
    }, 1000);
    closeBtn.onclick = () => { if(closeBtn.classList.contains('active')) modal.classList.remove('show'); };
}, 10000);

// Кнопка вгору
window.onscroll = () => {
    let btn = document.getElementById('scrollTop');
    if(window.scrollY > window.innerHeight * 2/3) btn.classList.add('show');
    else btn.classList.remove('show');
};
document.getElementById('scrollTop').onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

// Запуск
renderHotOffers();
updateCart();
switchSection('home');