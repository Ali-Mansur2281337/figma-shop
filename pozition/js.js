// Элементы страниц
const overlay = document.getElementById('overlay');
const sideDrawer = document.getElementById('sideDrawer');
const cartDrawer = document.getElementById('cartDrawer');

const burgerBtn = document.getElementById('burgerBtn');
const closeDrawerBtn = document.getElementById('closeDrawerBtn');

const cartBtn = document.getElementById('cartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const profileBtn = document.getElementById('profileBtn');

const shopToggle = document.getElementById('shopToggle');
const shopDropdown = document.getElementById('shopDropdown');

const mobileSearchBtn = document.getElementById('mobileSearchBtn');
const mobileSearchBar = document.getElementById('mobileSearchBar');
const searchInput = document.getElementById('searchInput');
const mobileSearchInput = document.getElementById('mobileSearchInput');

const shopNowBtn = document.getElementById('shopNowBtn');
const toast = document.getElementById('toast');

// Корзина (простой счетчик)
let qty = 1;
const pricePerItem = 120;
const itemQtyEl = document.getElementById('itemQty');
const cartTotalEl = document.getElementById('cartTotal');
const cartCountEl = document.getElementById('cartBadge');
const cartDrawerCountEl = document.getElementById('cartCount');
const minusQtyBtn = document.getElementById('minusQty');
const plusQtyBtn = document.getElementById('plusQty');
const checkoutBtn = document.getElementById('checkoutBtn');

// Показать короткое сообщение внизу экрана
function showToast(text) {
    toast.textContent = text;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2200);
}

// Закрыть все панели и фон
function closeAllPanels() {
    sideDrawer.classList.remove('open');
    cartDrawer.classList.remove('open');
    overlay.classList.remove('active');
    shopDropdown.classList.remove('open');
    shopToggle.classList.remove('open');
}

// 1. Боковое меню слева по клику на бургер
burgerBtn.addEventListener('click', () => {
    closeAllPanels();
    sideDrawer.classList.add('open');
    overlay.classList.add('active');
});

closeDrawerBtn.addEventListener('click', closeAllPanels);

// Ссылки внутри бокового меню закрывают панель при клике
sideDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        showToast(`Opened: ${link.textContent}`);
        closeAllPanels();
    });
});

// 2. Боковая панель корзины справа
cartBtn.addEventListener('click', () => {
    closeAllPanels();
    cartDrawer.classList.add('open');
    overlay.classList.add('active');
});

closeCartBtn.addEventListener('click', closeAllPanels);

// Клик по затемнению закрывает панели
overlay.addEventListener('click', closeAllPanels);

// Закрытие по клавише Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeAllPanels();
    }
});

// 3. Выпадающее меню "Shop"
shopToggle.addEventListener('click', (e) => {
    e.preventDefault();
    shopDropdown.classList.toggle('open');
    shopToggle.classList.toggle('open');
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown-wrap')) {
        shopDropdown.classList.remove('open');
        shopToggle.classList.remove('open');
    }
});

// 4. Поиск на ПК и телефоне
mobileSearchBtn.addEventListener('click', () => {
    mobileSearchBar.classList.toggle('active');
    if (mobileSearchBar.classList.contains('active')) {
        mobileSearchInput.focus();
    }
});

function handleSearchEnter(input) {
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const query = input.value.trim();
            if (query) {
                showToast(`Searching for: "${query}"`);
            } else {
                showToast('Type something to search');
            }
        }
    });
}

handleSearchEnter(searchInput);
handleSearchEnter(mobileSearchInput);

// 5. Изменение количества в корзине
function updateCartUI() {
    itemQtyEl.textContent = qty;
    cartTotalEl.textContent = `$${qty * pricePerItem}`;
    cartCountEl.textContent = qty;
    cartDrawerCountEl.textContent = qty;
}

plusQtyBtn.addEventListener('click', () => {
    qty += 1;
    updateCartUI();
});

minusQtyBtn.addEventListener('click', () => {
    if (qty > 1) {
        qty -= 1;
        updateCartUI();
    } else {
        showToast('Minimum quantity is 1');
    }
});

checkoutBtn.addEventListener('click', () => {
    showToast(`Order placed for $${qty * pricePerItem}!`);
    closeAllPanels();
});

// 6. Кнопка профиля и кнопка Shop Now
profileBtn.addEventListener('click', () => {
    showToast('Profile opened');
});

shopNowBtn.addEventListener('click', () => {
    showToast('Welcome to SHOP.CO!');
});