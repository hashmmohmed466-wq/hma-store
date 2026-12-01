// 1. إعدادات السحابة والحماية والواتساب
const STORE_CLOUD_URL = 'https://script.google.com/macros/s/AKfycbxqAVlywGMIaDf4dQ8xI7fv_TXL0C7yczqm7xc3ax0j3tMSBURjZqoWA0xntcWyPE1k/exec';
const STORE_ADMIN_PIN = '2026';
const WHATSAPP_MAIN = '218931458549';
const WHATSAPP_SECONDARY = '249998040864';

let catalog = [
  {
    id: 'PRD-101',
    name: 'باقة الانطلاقة: استضافة سحابية + نطاق (.com)',
    category: 'الاستضافة والنطاقات',
    cost: 130,
    price: 250,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80',
    desc: 'استضافة سريعة بسعة 10GB، نطاق رسمي لمدة سنة، شهادة أمان SSL، وبريد رسمي باسم شركتك.',
    inStock: 'yes'
  },
  {
    id: 'PRD-102',
    name: 'باقة الأعمال: استضافة فائقة + 5 إيميلات رسمية',
    category: 'الاستضافة والنطاقات',
    cost: 220,
    price: 450,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80',
    desc: 'أداء عالٍ للشركات والمؤسسات، نسخ احتياطي أسبوعي، حماية متقدمة، ودعم فني متواصل.',
    inStock: 'yes'
  },
  {
    id: 'PRD-103',
    name: 'تصميم موقع تعريفي احترافي للشركات',
    category: 'تطوير المواقع والمتاجر',
    cost: 300,
    price: 750,
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
    desc: 'موقع متجاوب مع الهواتف يعرض هوية شركتك وخدماتك مع ربط مباشر بالواتساب وخرائط جوجل.',
    inStock: 'yes'
  },
  {
    id: 'PRD-104',
    name: 'إنشاء متجر إلكتروني سحابي متكامل (نظام HMA)',
    category: 'تطوير المواقع والمتاجر',
    cost: 450,
    price: 1200,
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
    desc: 'متجر سحابي سريع بلوحة تحكم لإدارة المنتجات والأسعار لحظياً، سلة ذكية، وربط مباشر بواتساب.',
    inStock: 'yes'
  },
  {
    id: 'PRD-105',
    name: 'نظام الموظف الرقمي الذكي لخدمة العملاء',
    category: 'الأنظمة الذكية',
    cost: 350,
    price: 900,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80',
    desc: 'مساعد ذكاء اصطناعي مخصص للرد الآلي على استفسارات عملائك وتنظيم الحجوزات والطلبات على مدار الساعة.',
    inStock: 'yes'
  },
  {
    id: 'PRD-106',
    name: 'منظومة الإدارة السحابية المخصصة (مؤسسات / عيادات)',
    category: 'الأنظمة الذكية',
    cost: 600,
    price: 1600,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80',
    desc: 'نظام إداري متكامل ومخصص لإدارة العمليات اليومية، المخزون، أو الاستقبال والملفات بمزامنة فورية.',
    inStock: 'yes'
  }
];

let cart = [];
let activeCategory = 'الكل';
let appliedPromoCode = '';

async function loadCatalogFromCloud() {
  const statusEl = document.getElementById('syncStatus');
  try {
    const res = await fetch(STORE_CLOUD_URL, { redirect: 'follow' });
    const text = await res.text();
    const data = JSON.parse(text);
    if (data.status === 'ok' && Array.isArray(data.products) && data.products.length > 0) {
      catalog = data.products.map(p => ({
        ...p,
        cost: Number(p.cost) || 0,
        price: Number(p.price) || 0
      }));
      statusEl.innerText = '● متصل بالسحابة — الأسعار والمنتجات محدثة لحظياً';
    } else if (data.status === 'ok') {
      statusEl.innerText = '● متصل بالسحابة — الأسعار والمنتجات محدثة لحظياً';
    } else {
      statusEl.innerText = '● وضع العمل دون اتصال';
    }
  } catch (e) {
    statusEl.innerText = '● وضع العمل دون اتصال';
  }
  renderCatalog();
}

function setCategory(cat, btn) {
  activeCategory = cat;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderCatalog();
}

function renderCatalog() {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const filtered = catalog.filter(p => {
    const matchCat = activeCategory === 'الكل' || p.category === activeCategory;
    const matchText = String(p.name).toLowerCase().includes(q) || String(p.desc).toLowerCase().includes(q);
    return matchCat && matchText;
  });

  const grid = document.getElementById('productsGrid');
  if (!filtered.length) {
    grid.innerHTML = '<p style="text-align:center;color:#94a3b8;grid-column:1/-1;">لا توجد باقات مطابقة لبحثك حالياً.</p>';
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const available = String(p.inStock) !== 'no';
    return `
      <article class="prod-card">
        <div class="prod-img-wrap">
          <img src="${p.image || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80'}" alt="${p.name}">
          <span class="cat-badge">${p.category}</span>
          <span class="stock-badge ${available ? 'in-stock' : 'out-stock'}">${available ? 'متاح للطلب' : 'غير متاح'}</span>
        </div>
        <div class="prod-body">
          <h3>${p.name}</h3>
          <p>${p.desc || ''}</p>
          <div class="prod-footer">
            <span class="price-tag">${p.price} د.ل</span>
            <button type="button" class="btn-add" ${available ? '' : 'disabled'} onclick="addToCart('${p.id}')">
              ${available ? '+ أضف للسلة' : 'غير متاح'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function addToCart(prodId) {
  const prod = catalog.find(p => String(p.id) === String(prodId));
  if (!prod) return;
  const existing = cart.find(c => String(c.id) === String(prodId));
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...prod, qty: 1 });
  }
  updateCartUI();
  toggleCart(true);
}

function changeQty(prodId, delta) {
  const item = cart.find(c => String(c.id) === String(prodId));
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(c => String(c.id) !== String(prodId));
  }
  updateCartUI();
}

function toggleCart(forceOpen) {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  const open = typeof forceOpen === 'boolean' ? forceOpen : !drawer.classList.contains('open');
  drawer.classList.toggle('open', open);
  overlay.style.display = open ? 'block' : 'none';
}

function applyPromo() {
  appliedPromoCode = document.getElementById('promoInput').value.trim().toUpperCase();
  updateCartSummary();
}

function calculateSmartCart(items, promoCode) {
  let totalCost = 0;
  let subTotal = 0;
  for (let item of items) {
    totalCost += (Number(item.cost) || 0) * item.qty;
    subTotal += (Number(item.price) || 0) * item.qty;
  }

  let requestedRate = 0;
  if (promoCode === 'HMA10') requestedRate = 0.10;
  else if (promoCode === 'VIP20') requestedRate = 0.20;

  let discount = subTotal * requestedRate;
  let msg = '';

  if (promoCode && requestedRate === 0) {
    msg = 'كود الخصم غير صالح.';
  } else if (requestedRate > 0 && totalCost > 0) {
    const minAllowedTotal = totalCost * 1.15;
    if (subTotal - discount < minAllowedTotal) {
      discount = Math.max(0, subTotal - minAllowedTotal);
      msg = 'تم تطبيق أقصى خصم مسموح به لحماية هامش الربح.';
    } else {
      msg = `تم تفعيل خصم ${requestedRate * 100}% بنجاح!`;
    }
  }

  return {
    subTotal: Math.round(subTotal),
    discount: Math.round(discount),
    msg
  };
}

function updateCartUI() {
  document.getElementById('cartCount').innerText = cart.reduce((s, i) => s + i.qty, 0);
  const listEl = document.getElementById('cartItems');

  if (!cart.length) {
    listEl.innerHTML = '<p style="text-align:center;color:#94a3b8;margin-top:30px;">سلة المشتريات فارغة حالياً.</p>';
  } else {
    listEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div>
          <strong style="font-size:0.88rem;">${item.name}</strong>
          <div style="font-size:0.78rem;color:#f59e0b;">${item.price} د.ل × ${item.qty}</div>
        </div>
        <div class="qty-controls">
          <button type="button" onclick="changeQty('${item.id}', -1)">-</button>
          <span>${item.qty}</span>
          <button type="button" onclick="changeQty('${item.id}', 1)">+</button>
        </div>
      </div>
    `).join('');
  }
  updateCartSummary();
}

function updateCartSummary() {
  const shipping = Number(document.getElementById('custCity').value) || 0;
  const calc = calculateSmartCart(cart, appliedPromoCode);
  const finalTotal = Math.max(0, calc.subTotal - calc.discount) + (cart.length ? shipping : 0);

  document.getElementById('promoMsg').innerText = calc.msg;
  document.getElementById('sumSub').innerText = calc.subTotal + ' د.ل';
  document.getElementById('sumDisc').innerText = '-' + calc.discount + ' د.ل';
  document.getElementById('sumShip').innerText = (cart.length ? shipping : 0) + ' د.ل';
  document.getElementById('sumFinal').innerText = finalTotal + ' د.ل';
}

async function submitOrder() {
  if (!cart.length) return alert('السلة فارغة! أضف باقة واحدة على الأقل.');
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  if (!name || !phone) return alert('يرجى إدخال الاسم ورقم الهاتف لإتمام الطلب.');

  const citySelect = document.getElementById('custCity');
  const cityText = citySelect.options[citySelect.selectedIndex].text;
  const shipping = Number(citySelect.value) || 0;
  const calc = calculateSmartCart(cart, appliedPromoCode);
  const finalTotal = (calc.subTotal - calc.discount) + shipping;
  const orderId = 'ORD-' + Math.floor(1000 + Math.random() * 9000);
  const itemsSummary = cart.map(i => `${i.name} (×${i.qty})`).join(' + ');

  fetch(STORE_CLOUD_URL, {
    method: 'POST',
    body: JSON.stringify({
      action: 'create_order',
      order: {
        orderId, customerName: name, phone, city: cityText,
        itemsSummary, subTotal: calc.subTotal, discount: calc.discount,
        finalTotal, createdAt: new Date().toISOString()
      }
    })
  }).catch(() => {});

  const msg = `طلب جديد من متجر HMA (${orderId})\n` +
    `• العميل: ${name}\n` +
    `• الهاتف: ${phone}\n` +
    `• الاستلام/التفعيل: ${cityText}\n` +
    `• الباقات:\n${cart.map(i => `  - ${i.name} (الكمية: ${i.qty}) = ${i.price * i.qty} د.ل`).join('\n')}\n` +
    `• الخصم: ${calc.discount} د.ل\n` +
    `• الإجمالي النهائي: ${finalTotal} د.ل\n` +
    `• أرقام التواصل المباشر: +${WHATSAPP_MAIN} | +${WHATSAPP_SECONDARY}`;

  window.open(`https://wa.me/${WHATSAPP_MAIN}?text=${encodeURIComponent(msg)}`, '_blank');
  cart = [];
  updateCartUI();
  toggleCart(false);
}

function contactSupport() {
  const useLibya = confirm('اختر رقم خدمة العملاء:\n• اضغط (موافق / OK) للتواصل عبر رقم ليبيا (+218931458549)\n• اضغط (إلغاء / Cancel) للتواصل عبر رقم السودان (+249998040864)');
  const targetNum = useLibya ? WHATSAPP_MAIN : WHATSAPP_SECONDARY;
  window.open(`https://wa.me/${targetNum}?text=${encodeURIComponent('مرحباً فريق خدمة العملاء في شركة HMA، لدي استفسار بخصوص باقات المتجر.')}`, '_blank');
}

function openAdminModal() {
  document.getElementById('adminModal').style.display = 'flex';
}
function closeAdminModal() {
  document.getElementById('adminModal').style.display = 'none';
}
function unlockStoreAdmin() {
  if (document.getElementById('storePinInput').value.trim() === STORE_ADMIN_PIN) {
    document.getElementById('adminPinView').style.display = 'none';
    document.getElementById('adminManageView').style.display = 'block';
    renderAdminProducts();
  } else {
    alert('رمز الإدارة غير صحيح!');
  }
}

function renderAdminProducts() {
  document.getElementById('adminProductsList').innerHTML = catalog.map(p => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:8px;border-bottom:1px solid #1e293b;font-size:0.82rem;">
      <span>${p.name} (${p.price} د.ل)</span>
      <button type="button" style="background:#ef4444;color:#fff;border:none;padding:4px 8px;border-radius:6px;cursor:pointer;" onclick="deleteStoreProduct('${p.id}')">حذف</button>
    </div>
  `).join('');
}

async function saveNewProduct() {
  const name = document.getElementById('pName').value.trim();
  const price = Number(document.getElementById('pPrice').value);
  if (!name || !price) return alert('يرجى إدخال اسم الباقة وسعر البيع.');

  const prod = {
    id: 'PRD-' + Math.floor(100 + Math.random() * 900),
    name,
    category: document.getElementById('pCat').value,
    cost: Number(document.getElementById('pCost').value) || 0,
    price,
    image: document.getElementById('pImage').value.trim(),
    desc: document.getElementById('pDesc').value.trim(),
    inStock: document.getElementById('pStock').value
  };

  catalog.unshift(prod);
  renderCatalog();
  renderAdminProducts();

  await fetch(STORE_CLOUD_URL, {
    method: 'POST',
    body: JSON.stringify({ action: 'save_product', product: prod })
  });
  alert('تم نشر الباقة وحفظها سحابياً بنجاح!');
}

async function deleteStoreProduct(id) {
  if (!confirm('حذف هذه الباقة نهائياً؟')) return;
  catalog = catalog.filter(p => String(p.id) !== String(id));
  renderCatalog();
  renderAdminProducts();
  await fetch(STORE_CLOUD_URL, {
    method: 'POST',
    body: JSON.stringify({ action: 'delete_product', id })
  });
}

renderCatalog();
loadCatalogFromCloud();
