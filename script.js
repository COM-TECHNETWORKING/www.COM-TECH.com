const ADMIN_PASSCODE = "admin123";
let isAdminLoggedIn = false;

// الأولوية حسب طلبك: حواسب مكتبية ثم لابتوب ثم باقي الفئات
const CATEGORIES = [
    { key: "desktop", ar: "حواسب مكتبية", en: "Desktops" },
    { key: "laptop", ar: "لابتوب", en: "Laptops" },
    { key: "ram", ar: "رام (RAM)", en: "RAM" },
    { key: "gpu", ar: "كارت غرافيك", en: "Graphics Cards" },
    { key: "monitor", ar: "شاشة", en: "Monitors" },
    { key: "cpu", ar: "معالج (CPU)", en: "Processors" },
    { key: "printer", ar: "طابعات", en: "Printers" },
    { key: "mouse", ar: "ماوسات", en: "Mice" },
    { key: "keyboard", ar: "كيبوردات", en: "Keyboards" },
    { key: "headset", ar: "سماعات", en: "Headsets" },
    { key: "accessory", ar: "إكسسوارات", en: "Accessories" }
];

const CATEGORY_MAP = CATEGORIES.reduce((acc, item) => {
    acc[item.key] = item;
    return acc;
}, {});

const defaultProducts = [
    {
        id: 1,
        name: "حاسوب مكتبي للعمل (i5 / 16GB / SSD)",
        category: "desktop",
        price: 68000,
        stock: 8,
        specs: "المعالج: Intel Core i5\nالرام: 16GB\nالتخزين: 512GB SSD",
        image: "https://via.placeholder.com/300x200/333333/ffffff?text=Office+Desktop"
    },
    {
        id: 2,
        name: "ASUS ROG Zephyrus M16 (i7 / RTX 4070)",
        category: "laptop",
        price: 285000,
        stock: 5,
        specs: "المعالج: Intel Core i7\nكارت الغرافيك: NVIDIA RTX 4070\nالرام: 16GB | التخزين: 1TB SSD",
        image: "https://via.placeholder.com/300x200/111111/e63946?text=ROG+Zephyrus+M16"
    },
    {
        id: 3,
        name: "Corsair Vengeance DDR5 32GB (2x16GB) 6000MHz",
        category: "ram",
        price: 24000,
        stock: 9,
        specs: "النوع: DDR5\nالسعة: 32GB\nالتردد: 6000MHz",
        image: "https://via.placeholder.com/300x200/222222/e63946?text=DDR5+32GB"
    },
    {
        id: 4,
        name: "NVIDIA GeForce RTX 5090 32GB",
        category: "gpu",
        price: 420000,
        stock: 10,
        specs: "الذاكرة: 32GB GDDR7\nدعم 4K / 8K وألعاب الجيل الجديد\nتبريد ثلاثي المراوح",
        image: "https://via.placeholder.com/300x200/111111/e63946?text=RTX+5090"
    },
    {
        id: 5,
        name: "شاشة ASUS TUF 27\" 180Hz IPS",
        category: "monitor",
        price: 42000,
        stock: 6,
        specs: "الحجم: 27 بوصة IPS\nمعدل التحديث: 180Hz\nالاستجابة: 1ms",
        image: "https://via.placeholder.com/300x200/111111/ffffff?text=Monitor+180Hz"
    },
    {
        id: 6,
        name: "Intel Core i7-14700K",
        category: "cpu",
        price: 72000,
        stock: 8,
        specs: "20 نواة (8 أداء + 12 كفاءة)\nتردد حتى 5.6 GHz\nمقبس LGA 1700",
        image: "https://via.placeholder.com/300x200/111111/e63946?text=Core+i7-14700K"
    },
    {
        id: 7,
        name: "Epson EcoTank L3250 Wi-Fi",
        category: "printer",
        price: 36000,
        stock: 6,
        specs: "طباعة، نسخ، مسح ضوئي\nاتصال Wi-Fi\nخزان حبر اقتصادي",
        image: "https://via.placeholder.com/300x200/222222/e63946?text=Epson+L3250"
    },
    {
        id: 8,
        name: "HAVIT MS1001S Gaming Mouse",
        category: "mouse",
        price: 3500,
        stock: 15,
        specs: "حساسية DPI حتى 7200\nإضاءة RGB\nأزرار قابلة للبرمجة",
        image: "https://via.placeholder.com/300x200/111111/e63946?text=Mouse+MS1001S"
    },
    {
        id: 9,
        name: "Mechanical Gaming Keyboard RGB",
        category: "keyboard",
        price: 8500,
        stock: 12,
        specs: "سويتش ميكانيكي\nإضاءة RGB\nكابل USB مضفر",
        image: "https://via.placeholder.com/300x200/111111/ffffff?text=RGB+Keyboard"
    },
    {
        id: 10,
        name: "سماعة جيمنج محيطية 7.1",
        category: "headset",
        price: 6200,
        stock: 10,
        specs: "صوت محيطي 7.1\nميكروفون عازل للضجيج\nوسائد مريحة",
        image: "https://via.placeholder.com/300x200/222222/e63946?text=Gaming+Headset"
    },
    {
        id: 11,
        name: "كابل HDMI 2.1 + DisplayPort 1.4",
        category: "accessory",
        price: 2200,
        stock: 20,
        specs: "دعم 4K 120Hz / 8K\nموصلات مطلية بالذهب\nمتوافق مع VGA/DP عبر محول",
        image: "https://via.placeholder.com/300x200/111111/e63946?text=HDMI+DP+Cable"
    },
    {
        id: 12,
        name: "فلاش ديسك USB 3.2 128GB",
        category: "accessory",
        price: 4800,
        stock: 14,
        specs: "السعة: 128GB\nسرعة نقل عالية USB 3.2\nهيكل معدني متين",
        image: "https://via.placeholder.com/300x200/222222/ffffff?text=USB+128GB"
    }
];

let products = JSON.parse(localStorage.getItem('comtech_networking_products_v6')) || defaultProducts;
let orders = JSON.parse(localStorage.getItem('comtech_networking_orders_v6')) || [];
let cart = [];
let currentCategory = 'all';
let isArabic = true;

function getCategoryLabel(catKey) {
    const item = CATEGORY_MAP[catKey];
    if (!item) return isArabic ? 'إكسسوارات' : 'Accessories';
    return isArabic ? item.ar : item.en;
}

function getCurrencyLabel() {
    return isArabic ? 'دج' : 'DZD';
}

function saveProducts() {
    localStorage.setItem('comtech_networking_products_v6', JSON.stringify(products));
}

function saveOrders() {
    localStorage.setItem('comtech_networking_orders_v6', JSON.stringify(orders));
}

function initCategoriesUI() {
    const bar = document.getElementById('categoriesBar');
    const menu = document.getElementById('categoriesDropdown');
    const selects = document.querySelectorAll('.category-select');

    const allItem = { key: "all", ar: "الكل", en: "All" };
    bar.innerHTML = "";
    menu.innerHTML = "";

    [allItem, ...CATEGORIES].forEach(cat => {
        const label = isArabic ? cat.ar : cat.en;

        const btn = document.createElement('button');
        btn.className = `cat-btn ${currentCategory === cat.key ? 'active' : ''}`;
        btn.dataset.cat = cat.key;
        btn.textContent = label;
        btn.onclick = () => selectCategory(cat.key);
        bar.appendChild(btn);

        const dropItem = document.createElement('button');
        dropItem.className = `dropdown-item ${currentCategory === cat.key ? 'active' : ''}`;
        dropItem.dataset.cat = cat.key;
        dropItem.textContent = label;
        dropItem.onclick = () => {
            selectCategory(cat.key);
            closeCategoriesMenu();
            showSection('store-section');
        };
        menu.appendChild(dropItem);
    });

    selects.forEach(select => {
        const prev = select.value;
        const placeholderText = isArabic ? 'الفئات' : 'Categories';
        select.innerHTML = `<option value="" disabled ${!prev ? 'selected' : ''}>${placeholderText}</option>` +
            CATEGORIES.map(cat => `<option value="${cat.key}">${isArabic ? cat.ar : cat.en}</option>`).join('');
        if (prev && CATEGORY_MAP[prev]) {
            select.value = prev;
        }
    });
}

function toggleCategoriesMenu(event) {
    event.stopPropagation();
    document.getElementById('categoriesDropdown').classList.toggle('open');
}

function closeCategoriesMenu() {
    document.getElementById('categoriesDropdown').classList.remove('open');
}

document.addEventListener('click', () => closeCategoriesMenu());

function selectCategory(cat) {
    currentCategory = cat;
    document.querySelectorAll('#categoriesBar .cat-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.cat === cat);
    });
    document.querySelectorAll('#categoriesDropdown .dropdown-item').forEach(d => {
        d.classList.toggle('active', d.dataset.cat === cat);
    });
    applyFilters();
}

// الدخول السري للأدمن (نقر مزدوج على الشعار أو #admin)
document.getElementById('secretLogo').addEventListener('dblclick', promptAdminLogin);
if (window.location.hash === '#admin') {
    promptAdminLogin();
}

function promptAdminLogin() {
    if (isAdminLoggedIn) {
        showSection('admin-section');
        return;
    }
    const code = prompt(isArabic ? 'أدخل الكود السري للمدير:' : 'Enter admin passcode:');
    if (code === ADMIN_PASSCODE) {
        isAdminLoggedIn = true;
        cart = [];
        updateCartCount();
        showSection('admin-section');
        showToast(isArabic ? 'تم تسجيل الدخول إلى لوحة المدير' : 'Logged in to admin panel');
    } else if (code !== null) {
        showToast(isArabic ? 'الكود السري غير صحيح!' : 'Invalid passcode!');
    }
}

function logoutAdmin() {
    isAdminLoggedIn = false;
    cart = [];
    updateCartCount();
    if (window.location.hash === '#admin') {
        history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    showSection('store-section');
    showToast(isArabic ? 'تم إنهاء جلسة المدير' : 'Admin session ended');
}

function showSection(sectionId) {
    if (sectionId === 'admin-section' && !isAdminLoggedIn) {
        promptAdminLogin();
        return;
    }

    // عند الانتقال من لوحة المدير إلى المتجر أو السلة، تُغلق جلسة المدير فوراً
    if (sectionId !== 'admin-section' && isAdminLoggedIn) {
        isAdminLoggedIn = false;
        cart = [];
        updateCartCount();
    }

    document.getElementById('store-section').style.display = 'none';
    document.getElementById('cart-section').style.display = 'none';
    document.getElementById('admin-section').style.display = 'none';
    document.getElementById(sectionId).style.display = 'block';

    if (sectionId === 'cart-section') renderCart();
    if (sectionId === 'admin-section') {
        updateOrdersCount();
        renderAdminProducts();
        renderAdminOrders();
    }
    if (sectionId === 'store-section') applyFilters();
}

function switchAdminTab(tab) {
    const isProducts = tab === 'products';
    document.getElementById('adminProductsTab').style.display = isProducts ? 'block' : 'none';
    document.getElementById('adminOrdersTab').style.display = isProducts ? 'none' : 'block';
    document.getElementById('tabProducts').classList.toggle('active', isProducts);
    document.getElementById('tabOrders').classList.toggle('active', !isProducts);
}

function displayProducts(items) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    if (items.length === 0) {
        grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; font-size:18px;">${
            isArabic ? 'لا توجد منتجات مطابقة لبحثك.' : 'No matching products found.'
        }</p>`;
        return;
    }

    items.forEach(p => {
        const isOut = p.stock <= 0;
        const shortSpecs = p.specs ? p.specs.split('\n')[0] : '';
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${p.image}" alt="${p.name}">
            <div class="product-category">${getCategoryLabel(p.category)}</div>
            <div class="product-title">${p.name}</div>
            ${shortSpecs ? `<div class="product-specs-preview">${shortSpecs}</div>` : ''}
            <div class="product-stock ${isOut ? 'out-of-stock' : 'in-stock'}">
                ${
                    isOut
                        ? (isArabic ? 'نفذت الكمية (0)' : 'Out of stock (0)')
                        : (isArabic ? `المتوفر: ${p.stock} حبة` : `In stock: ${p.stock}`)
                }
            </div>
            <div class="product-price">${Number(p.price).toLocaleString()} ${getCurrencyLabel()}</div>
            <div class="card-buttons">
                <button class="buy-btn" ${isOut ? 'disabled' : ''} onclick="addToCart(${p.id})">
                    ${isOut ? (isArabic ? 'غير متوفر' : 'Unavailable') : (isArabic ? 'شراء' : 'Buy')}
                </button>
                <button class="specs-btn" onclick="openSpecsModal(${p.id})">
                    ${isArabic ? 'التفاصيل' : 'Specs'}
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function openSpecsModal(id) {
    const p = products.find(item => item.id === id);
    if (!p) return;
    document.getElementById('modalTitle').textContent = p.name;
    document.getElementById('modalCategory').textContent = getCategoryLabel(p.category);
    document.getElementById('modalSpecs').innerHTML = (p.specs || (isArabic ? 'لا توجد تفاصيل إضافية.' : 'No extra specs.')).replace(/\n/g, '<br>');
    document.getElementById('modalPrice').textContent = `${Number(p.price).toLocaleString()} ${getCurrencyLabel()}`;
    const buyBtn = document.getElementById('modalBuyBtn');
    buyBtn.disabled = p.stock <= 0;
    buyBtn.textContent = p.stock <= 0 ? (isArabic ? 'نفذت الكمية' : 'Out of stock') : (isArabic ? 'إضافة للسلة' : 'Add to Cart');
    buyBtn.onclick = () => {
        addToCart(p.id);
        closeModalById('specsModal');
    };
    document.getElementById('specsModal').style.display = 'flex';
}

function closeModal(event, modalId) {
    if (event.target.id === modalId) closeModalById(modalId);
}

function closeModalById(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

document.getElementById('searchInput').addEventListener('input', applyFilters);

function applyFilters() {
    const txt = document.getElementById('searchInput').value.toLowerCase();
    const filtered = products.filter(p => {
        const matchCat = (currentCategory === 'all' || p.category === currentCategory);
        const catObj = CATEGORY_MAP[p.category];
        const catLabel = catObj ? `${catObj.ar} ${catObj.en}`.toLowerCase() : '';
        const matchTxt = p.name.toLowerCase().includes(txt) || catLabel.includes(txt) || (p.specs && p.specs.toLowerCase().includes(txt));
        return matchCat && matchTxt;
    });
    displayProducts(filtered);
}

function addToCart(productId) {
    if (isAdminLoggedIn) {
        showToast(isArabic ? 'وضع المدير لا يسمح بالشراء' : 'Admin mode cannot purchase');
        return;
    }
    const product = products.find(p => p.id === productId);
    if (!product || product.stock <= 0) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        if (existing.qty >= product.stock) {
            showToast(isArabic ? 'لا يمكن إضافة أكثر من الكمية المتوفرة!' : 'Cannot exceed available stock!');
            return;
        }
        existing.qty++;
    } else {
        cart.push({ id: product.id, name: product.name, price: Number(product.price), qty: 1 });
    }
    updateCartCount();
    showToast(isArabic ? `تمت إضافة "${product.name}" إلى السلة` : `Added "${product.name}" to cart`);
}

function updateCartCount() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cartCount').textContent = totalQty;
}

function renderCart() {
    const container = document.getElementById('cartItemsContainer');
    const totalEl = document.getElementById('cartTotal');
    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = `<p style="text-align:center; padding:20px; background:white; border-radius:8px;">${
            isArabic ? 'السلة فارغة حالياً.' : 'Your cart is currently empty.'
        }</p>`;
        totalEl.textContent = '0';
        return;
    }

    let total = 0;
    cart.forEach((item, index) => {
        total += item.price * item.qty;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div>
                <strong>${item.name}</strong><br>
                <span>${isArabic ? 'السعر' : 'Price'}: ${item.price.toLocaleString()} ${getCurrencyLabel()}</span>
            </div>
            <div class="qty-controls">
                <button class="qty-btn" onclick="updateCartQty(${index}, -1)">-</button>
                <strong>${item.qty}</strong>
                <button class="qty-btn" onclick="updateCartQty(${index}, 1)">+</button>
                <button class="btn-danger" onclick="removeFromCart(${index})">${isArabic ? 'حذف' : 'Remove'}</button>
            </div>
        `;
        container.appendChild(div);
    });

    totalEl.textContent = total.toLocaleString();
}

function updateCartQty(index, change) {
    const item = cart[index];
    const prod = products.find(p => p.id === item.id);
    if (!prod) return;

    const newQty = item.qty + change;
    if (newQty <= 0) {
        cart.splice(index, 1);
    } else if (newQty > prod.stock) {
        showToast(isArabic ? 'وصلت للحد الأقصى المتوفر في المخزون!' : 'Reached maximum stock!');
        return;
    } else {
        item.qty = newQty;
    }
    updateCartCount();
    renderCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    renderCart();
}

function confirmPurchase(event) {
    event.preventDefault();
    if (cart.length === 0) {
        showToast(isArabic ? 'السلة فارغة!' : 'Cart is empty!');
        return;
    }

    const firstName = document.getElementById('custFirstName').value.trim();
    const lastName = document.getElementById('custLastName').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const location = document.getElementById('custLocation').value.trim();

    let total = 0;
    const purchasedItems = [];

    cart.forEach(cartItem => {
        const prod = products.find(p => p.id === cartItem.id);
        const actualQty = prod ? Math.min(cartItem.qty, prod.stock) : cartItem.qty;
        if (actualQty > 0) {
            total += cartItem.price * actualQty;
            purchasedItems.push({ id: cartItem.id, name: cartItem.name, qty: actualQty, price: cartItem.price });
            if (prod) {
                prod.stock = Math.max(0, prod.stock - actualQty);
            }
        }
    });

    const newOrder = {
        id: Date.now(),
        date: new Date().toLocaleString('ar-DZ'),
        customer: `${firstName} ${lastName}`,
        phone,
        location,
        items: purchasedItems,
        total,
        status: 'pending'
    };

    orders.unshift(newOrder);
    saveProducts();
    saveOrders();
    updateOrdersCount();

    cart = [];
    updateCartCount();
    document.getElementById('checkoutForm').reset();
    showToast(isArabic ? `شكراً يا ${firstName}! تم إرسال الطلبية إلى لوحة المدير.` : `Thank you ${firstName}! Order sent to admin.`);
    showSection('store-section');
}

function renderAdminProducts() {
    const list = document.getElementById('adminProductsList');
    list.innerHTML = '';

    products.forEach(p => {
        const div = document.createElement('div');
        div.className = 'admin-item';
        div.innerHTML = `
            <div>
                <strong>${p.name}</strong> (${getCategoryLabel(p.category)})<br>
                <span>السعر: ${Number(p.price).toLocaleString()} دج | المتوفر: <strong>${p.stock}</strong></span>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button class="btn-header" onclick="openEditModal(${p.id})">تعديل</button>
                <button class="btn-header" onclick="changeStock(${p.id}, 1)">+1</button>
                <button class="btn-header" onclick="changeStock(${p.id}, -1)">-1</button>
                <button class="btn-danger" onclick="deleteProduct(${p.id})">حذف</button>
            </div>
        `;
        list.appendChild(div);
    });
}

function openEditModal(id) {
    const p = products.find(item => item.id === id);
    if (!p) return;
    document.getElementById('editId').value = p.id;
    document.getElementById('editName').value = p.name;
    document.getElementById('editPrice').value = p.price;
    document.getElementById('editCategory').value = p.category;
    document.getElementById('editStock').value = p.stock;
    document.getElementById('editSpecs').value = p.specs || '';
    document.getElementById('editImage').value = p.image || '';
    document.getElementById('editModal').style.display = 'flex';
}

function saveEditedProduct(event) {
    event.preventDefault();
    const id = Number(document.getElementById('editId').value);
    const p = products.find(item => item.id === id);
    if (!p) return;

    p.name = document.getElementById('editName').value.trim();
    p.price = Number(document.getElementById('editPrice').value);
    p.category = document.getElementById('editCategory').value;
    p.stock = Math.max(0, Number(document.getElementById('editStock').value));
    p.specs = document.getElementById('editSpecs').value.trim();
    const img = document.getElementById('editImage').value.trim();
    if (img) p.image = img;

    saveProducts();
    renderAdminProducts();
    closeModalById('editModal');
    showToast('تم حفظ التعديلات على المنتج');
}

function changeStock(id, amount) {
    const prod = products.find(p => p.id === id);
    if (!prod) return;
    prod.stock = Math.max(0, prod.stock + amount);
    saveProducts();
    renderAdminProducts();
}

function deleteProduct(id) {
    products = products.filter(p => p.id !== id);
    saveProducts();
    renderAdminProducts();
    showToast('تم حذف المنتج.');
}

function addNewProduct(event) {
    event.preventDefault();
    const cat = document.getElementById('newCategory').value;
    if (!cat) {
        showToast(isArabic ? 'يرجى اختيار الفئة أولاً!' : 'Please select a category first!');
        return;
    }
    const name = document.getElementById('newName').value.trim();
    const price = Number(document.getElementById('newPrice').value);
    const stock = Math.max(0, Number(document.getElementById('newStock').value));
    const specs = document.getElementById('newSpecs').value.trim();
    let image = document.getElementById('newImage').value.trim();
    if (!image) {
        image = `https://via.placeholder.com/300x200/111111/e63946?text=${encodeURIComponent(name.substring(0, 15))}`;
    }

    products.push({
        id: Date.now(),
        name,
        category: cat,
        price,
        stock,
        specs,
        image
    });

    saveProducts();
    document.getElementById('addProductForm').reset();
    document.getElementById('newCategory').selectedIndex = 0; // إعادة اختيار "الفئات"
    renderAdminProducts();
    showToast('تمت إضافة المنتج بنجاح!');
}

function updateOrdersCount() {
    document.getElementById('ordersCount').textContent = orders.length;
}

function renderAdminOrders() {
    const list = document.getElementById('adminOrdersList');
    list.innerHTML = '';

    if (orders.length === 0) {
        list.innerHTML = '<p style="grid-column:1/-1; text-align:center; padding:20px; background:white; border-radius:8px;">لا توجد طلبيات بعد.</p>';
        return;
    }

    orders.forEach(order => {
        const isConfirmed = order.status === 'confirmed';
        const itemsHtml = order.items
            .map(i => `<div>• ${i.name} — <strong>×${i.qty}</strong> (${(i.price * i.qty).toLocaleString()} دج)</div>`)
            .join('');

        const card = document.createElement('div');
        card.className = `order-card ${isConfirmed ? 'confirmed' : ''}`;
        card.innerHTML = `
            <div class="order-card-top">
                <strong>طلب #${String(order.id).slice(-5)}</strong>
                <span class="order-badge ${isConfirmed ? 'order-confirmed' : 'order-pending'}">
                    ${isConfirmed ? 'مؤكدة' : 'بانتظار التأكيد'}
                </span>
            </div>
            <div class="order-meta">
                <div><strong>الزبون:</strong> ${order.customer}</div>
                <div><strong>الهاتف:</strong> ${order.phone}</div>
                <div><strong>الموقع:</strong> ${order.location}</div>
                <div><strong>التاريخ:</strong> ${order.date}</div>
            </div>
            <div class="order-items-list">${itemsHtml}</div>
            <div class="product-price" style="margin:0; font-size:16px;">المجموع: ${Number(order.total).toLocaleString()} دج</div>
            <div class="order-actions">
                ${
                    !isConfirmed
                        ? `<button class="btn-success" onclick="setOrderStatus(${order.id}, 'confirmed')">تأكيد الطلبية</button>`
                        : `<button class="btn-warning" onclick="setOrderStatus(${order.id}, 'pending')">تراجع عن التأكيد</button>`
                }
                <button class="btn-danger" onclick="deleteOrder(${order.id})">حذف</button>
            </div>
        `;
        list.appendChild(card);
    });
}

function setOrderStatus(orderId, status) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    order.status = status;
    saveOrders();
    renderAdminOrders();
    showToast(status === 'confirmed' ? 'تم تأكيد الطلبية' : 'تم التراجع عن تأكيد الطلبية');
}

function deleteOrder(orderId) {
    orders = orders.filter(o => o.id !== orderId);
    saveOrders();
    updateOrdersCount();
    renderAdminOrders();
    showToast('تم حذف الطلبية');
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.style.display = 'block';
    setTimeout(() => { toast.style.display = 'none'; }, 3000);
}

function applyLanguageUI() {
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.documentElement.lang = isArabic ? 'ar' : 'en';
    document.getElementById('langToggle').textContent = isArabic ? 'English' : 'العربية';
    document.getElementById('navStoreBtn').textContent = isArabic ? 'المتجر' : 'Store';
    document.getElementById('categoriesMenuBtn').textContent = isArabic ? 'فئات ▾' : 'Categories ▾';
    document.getElementById('cartLabel').textContent = isArabic ? 'السلة' : 'Cart';

    document.getElementById('searchInput').placeholder = isArabic
        ? 'ابحث عن حاسوب مكتبي، لابتوب، رام، كابل HDMI، طابعة...'
        : 'Search desktops, laptops, RAM, HDMI cables, printers...';

    document.getElementById('bannerTitle').textContent = isArabic ? 'قوة الأداء بين يديك' : 'Performance Power at Your Fingertips';
    document.getElementById('bannerSub').textContent = isArabic
        ? 'حواسب مكتبية، لابتوبات، رام، كروت غرافيك، شاشات، طابعات، وكابلات أصلية'
        : 'Desktops, Laptops, RAM, GPUs, Monitors, Printers & Original Cables';

    document.getElementById('servicesTitle').textContent = isArabic ? '🛠️ الخدمات' : '🛠️ Services';
    document.getElementById('srv1Title').textContent = isArabic ? 'صيانة وتركيب القطع' : 'PC Assembly & Maintenance';
    document.getElementById('srv1Desc').textContent = isArabic
        ? 'تركيب المعالجات، الرام، كروت الغرافيك، وتنظيف وصيانة الحواسب داخل المحل.'
        : 'CPU, RAM, and GPU installation, plus in-store cleaning and servicing.';
    document.getElementById('srv2Title').textContent = isArabic ? 'دعم الطابعات' : 'Printer Support';
    document.getElementById('srv2Desc').textContent = isArabic
        ? 'إعداد وتعريف الطابعات المكتبية والمنزلية وتوفير مستلزماتها.'
        : 'Setup, drivers, and supplies for office and home printers.';
    document.getElementById('srv3Title').textContent = isArabic ? 'تواصل مباشر' : 'Direct Contact';
    document.getElementById('srv3Desc').textContent = isArabic
        ? 'للاستفسار أو حجز موعد للمعاينة، تواصل معنا عبر الواتساب أو الهاتف أو زرنا في المحل.'
        : 'For inquiries or in-store viewing appointments, reach us via WhatsApp, phone, or visit the shop.';
    document.getElementById('waLink').textContent = isArabic ? 'واتساب' : 'WhatsApp';
    document.getElementById('telLink').textContent = isArabic ? 'اتصال هاتفي' : 'Call Us';

    document.getElementById('cartHeading').textContent = isArabic ? '🛒 سلة المشتريات وتأكيد الطلب' : '🛒 Shopping Cart & Checkout';
    document.getElementById('cartTotalLabel').textContent = isArabic ? 'المجموع الكلي' : 'Total';
    document.getElementById('checkoutHeading').textContent = isArabic ? 'معلومات الزبون والموقع لتأكيد الطلب' : 'Customer & Location Details';
    document.getElementById('custFirstName').placeholder = isArabic ? 'الاسم' : 'First Name';
    document.getElementById('custLastName').placeholder = isArabic ? 'اللقب' : 'Last Name';
    document.getElementById('custPhone').placeholder = isArabic ? 'رقم الهاتف لتأكيد الطلب' : 'Phone number';
    document.getElementById('custLocation').placeholder = isArabic ? 'الموقع / العنوان (الولاية، الحي، أو نقطة قريبة)' : 'Location / Address';
    document.getElementById('confirmPurchaseBtn').textContent = isArabic ? 'تأكيد الشراء الآن' : 'Confirm Purchase';
    document.getElementById('backFromCartBtn').textContent = isArabic ? '← العودة للمتجر' : '← Back to Store';

    document.getElementById('footerText').innerHTML = isArabic
        ? 'جميع الحقوق محفوظة &copy; 2026 <span>COM-TECH NETWORKING</span> | تفضل بزيارتنا في المحل لمعاينة القطع والطابعات مباشرة'
        : 'All rights reserved &copy; 2026 <span>COM-TECH NETWORKING</span> | Visit our shop to inspect PCs, parts, and printers in person';

    initCategoriesUI();
    applyFilters();
    if (document.getElementById('cart-section').style.display !== 'none') renderCart();
}

document.getElementById('langToggle').addEventListener('click', () => {
    isArabic = !isArabic;
    applyLanguageUI();
});

applyLanguageUI();