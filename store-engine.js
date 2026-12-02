// 1. إعدادات السحابة والحماية والواتساب
const STORE_CLOUD_URL = 'https://script.google.com/macros/s/AKfycbxqAVlywGMIaDf4dQ8xI7fv_TXL0C7yczqm7xc3ax0j3tMSBURjZqoWA0xntcWyPE1k/exec';
const STORE_ADMIN_PIN = '2026';
const WHATSAPP_MAIN = '218931458549';
const WHATSAPP_SECONDARY = '249998040864';

let catalog = [
  // --- هواتف سامسونج ---
  {
    id: 'SAM-01',
    name: 'Samsung Galaxy S24 Ultra (جملة / قطاعي)',
    category: 'هواتف سامسونج',
    cost: 0,
    price: 0,
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80',
    desc: 'متوفر بجميع السعات والألوان — توريد جملة للمحلات وبيع قطاعي مع ضمان.',
    inStock: 'yes'
  },
  {
    id: 'SAM-02',
    name: 'Samsung Galaxy A55 / A35 5G (جملة / قطاعي)',
    category: 'هواتف سامسونج',
    cost: 0,
    price: 0,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=80',
    desc: 'الأكثر طلباً في الفئة المتوسطة — متوفر بكميات تجارية وقطاعي.',
    inStock: 'yes'
  },
  {
    id: 'SAM-03',
    name: 'سلسلة Samsung Galaxy A15 / A05s الاقتصادية',
    category: 'هواتف سامسونج',
    cost: 0,
    price: 0,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80',
    desc: 'تشكيلة هواتف سامسونج الاقتصادية بأسعار الجملة والقطاعي.',
    inStock: 'yes'
  },

  // --- هواتف آيفون ---
  {
    id: 'IPH-01',
    name: 'iPhone 16 Pro Max / 16 Pro (جملة / قطاعي)',
    category: 'هواتف آيفون',
    cost: 0,
    price: 0,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80',
    desc: 'أحدث إصدارات آبل — نسخ عالمية أصلية بجميع السعات (جملة وقطاعي).',
    inStock: 'yes'
  },
  {
    id: 'IPH-02',
    name: 'iPhone 15 Pro Max / 15 العادي (جملة / قطاعي)',
    category: 'هواتف آيفون',
    cost: 0,
    price: 0,
    image: 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=600&q=80',
    desc: 'متوفر جديد ومستعمل نظيف (كسر زيرو) بأسعار تنافسية للتجار والأفراد.',
    inStock: 'yes'
  },
  {
    id: 'IPH-03',
    name: 'سلسلة iPhone 13 / 14 Pro Max',
    category: 'هواتف آيفون',
    cost: 0,
    price: 0,
    image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=600&q=80',
    desc: 'خيارات متعددة من أجهزة آيفون بأسعار الجملة والقطاعي.',
    inStock: 'yes'
  },

  // --- أجهزة كهربائية وشاشات ---
  {
    id: 'APP-01',
    name: 'ثلاجات وفريزرات منزلية وتجارية (مختلف المقاسات)',
    category: 'أجهزة كهربائية وشاشات',
    cost: 0,
    price: 0,
    image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=600&q=80',
    desc: 'ثلاجات باب وبابين وفريزرات أفقية ورأسية من أشهر الماركات الموفرة للطاقة (جملة وقطاعي).',
    inStock: 'yes'
  },
  {
    id: 'APP-02',
    name: 'شاشات سمارت 4K (32 / 43 / 55 / 65 / 75 بوصة)',
    category: 'أجهزة كهربائية وشاشات',
    cost: 0,
    price: 0,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&q=80',
    desc: 'شاشات ذكية فائقة الوضوح بأنظمة Android و WebOS مع رسيفر داخلي ومداخل متعددة (جملة وقطاعي).',
    inStock: 'yes'
  },
  {
    id: 'APP-03',
    name: 'غسالات أوتوماتيك ومكيفات وأجهزة منزلية متكاملة',
    category: 'أجهزة كهربائية وشاشات',
    cost: 0,
    price: 0,
    image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=600&q=80',
    desc: 'توريد وتجهيز كامل للمنازل والمعارض من الغسالات والمكيفات والأفران والأجهزة الكهربائية.',
    inStock: 'yes'
  },

  // --- ساعات ذكية ---
  {
    id: 'WTC-01',
    name: 'Apple Watch Ultra 2 / Series 9',
    category: 'ساعات ذكية',
    cost: 0,
    price: 0,
    image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600&q=80',
    desc: 'ساعات آبل الذكية الأصلية بمختلف المقاسات والأساور (جملة وقطاعي).',
    inStock: 'yes'
  },
  {
    id: 'WTC-02',
    name: 'Samsung Galaxy Watch 6 / Watch Ultra',
    category: 'ساعات ذكية',
    cost: 0,
    price: 0,
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&q=80',
    desc: 'ساعات سامسونج الذكية لمتابعة الرياضة والصحة والاتصال.',
    inStock: 'yes'
  },
  {
    id: 'WTC-03',
    name: 'تشكيلة ساعات ذكية اقتصادية (T900 / Ultra / HW)',
    category: 'ساعات ذكية',
    cost: 0,
    price: 0,
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&q=80',
    desc: 'توريد كراتين وكميات جملة وقطاعي من أحدث الساعات الذكية المتوافقة مع أندرويد وآيفون.',
    inStock: 'yes'
  },

  // --- إكسسوارات واستيكرات ---
  {
    id: 'ACC-01',
    name: 'استيكرات حماية شاشة (نانو / ضد الكسر / لقافة Privacy)',
    category: 'إكسسوارات واستيكرات',
    cost: 0,
    price: 0,
    image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&q=80',
    desc: 'لجميع موديلات آيفون وسامسونج — بيع بالباكيت والكميات (جملة وقطاعي).',
    inStock: 'yes'
  },
  {
    id: 'ACC-02',
    name: 'كفرات وجرابات حماية (سيليكون / MagSafe / شفاف)',
    category: 'إكسسوارات واستيكرات',
    cost: 0,
    price: 0,
    image: 'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=600&q=80',
    desc: 'تشكيلة واسعة من الكفرات العصرية والمقاومة للصدمات بأسعار الجملة.',
    inStock: 'yes'
  },
  {
    id: 'ACC-03',
    name: 'شواحن سريعة وكوابل أصلية (25W / 45W / PD)',
    category: 'إكسسوارات واستيكرات',
    cost: 0,
    price: 0,
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&q=80',
    desc: 'رؤوس شحن وكوابل Type-C و Lightning عالية الجودة (جملة وقطاعي).',
    inStock: 'yes'
  },

  // --- إلكترونيات متنوعة ---
  {
    id: 'ELC-01',
    name: 'سماعات لاسلكية (AirPods Pro / Galaxy Buds / سماعات بلوتوث)',
    category: 'إلكترونيات متنوعة',
    cost: 0,
    price: 0,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80',
    desc: 'سماعات أصلية ودرجة أولى بعزل ضوضاء وجودة صوت عالية (جملة وقطاعي).',
    inStock: 'yes'
  },
  {
    id: 'ELC-02',
    name: 'باور بانك (شواحن متنقلة 10000 و 20000mAh)',
    category: 'إلكترونيات متنوعة',
    cost: 0,
    price: 0,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&q=80',
    desc: 'بطاريات متنقلة سريعة الشحن من أشهر الماركات العالمية.',
    inStock: 'yes'
  },
  {
    id: 'ELC-03',
    name: 'توريدات إلكترونيات وأجهزة ذكية متنوعة حسب الطلب',
    category: 'إلكترونيات متنوعة',
    cost: 0,
    price: 0,
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80',
    desc: 'توفير وتوريد كافة الأجهزة الإلكترونية وملحقاتها للتجار والشركات والأفراد.',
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
    grid.innerHTML = '<p style="text-align:center;color:#94a3b8;grid-column:1/-1;">لا توجد منتجات مطابقة لبحثك حالياً.</p>';
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const available = String(p.inStock) !== 'no';
    const hasPrice = Number(p.price) > 0;
    return `
      <article class="prod-card">
        <div class="prod-img-wrap">
          <img src="${p.image || 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80'}" alt="${p.name}">
          <span class="cat-badge">${p.category}</span>
          <span class="stock-badge ${available ? 'in-stock' : 'out-stock'}">${available ? 'جملة / قطاعي' : 'غير متاح'}</span>
        </div>
        <div class="prod-body">
          <h3>${p.name}</h3>
          <p>${p.desc || ''}</p>
          <div class="prod-footer">
            <span class="price-tag">${hasPrice ? p.price + ' د.ل' : 'حسب الكمية'}</span>
            <button type="button" class="btn-add" ${available ? '' : 'disabled'} onclick="addToCart('${p.id}')">
              ${available ? '+ أضف لطلب التسعير' : 'غير متاح'}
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
    listEl.innerHTML = '<p style="text-align:center;color:#94a3b8;margin-top:30px;">سلة الطلبات فارغة حالياً.</p>';
  } else {
    listEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div>
          <strong style="font-size:0.88rem;">${item.name}</strong>
          <div style="font-size:0.78rem;color:#f59e0b;">${Number(item.price) > 0 ? item.price + ' د.ل × ' + item.qty : 'الكمية: ' + item.qty + ' (تسعير جملة/قطاعي)'}</div>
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
  const finalTotal = Math.max(0, calc.subTotal - calc.discount) + (cart.length && calc.subTotal > 0 ? shipping : 0);

  document.getElementById('promoMsg').innerText = calc.msg;
  document.getElementById('sumSub').innerText = calc.subTotal > 0 ? calc.subTotal + ' د.ل' : 'يُحدد عبر واتساب';
  document.getElementById('sumDisc').innerText = '-' + calc.discount + ' د.ل';
  document.getElementById('sumShip').innerText = (cart.length ? shipping : 0) + ' د.ل';
  document.getElementById('sumFinal').innerText = finalTotal > 0 ? finalTotal + ' د.ل' : 'طلب عرض سعر';
}

async function submitOrder() {
  if (!cart.length) return alert('السلة فارغة! أضف منتجاً واحداً على الأقل.');
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  if (!name || !phone) return alert('يرجى إدخال الاسم ورقم الهاتف لإتمام الطلب.');

  const citySelect = document.getElementById('custCity');
  const cityText = citySelect.options[citySelect.selectedIndex].text;
  const shipping = Number(citySelect.value) || 0;
  const calc = calculateSmartCart(cart, appliedPromoCode);
  const finalTotal = calc.subTotal > 0 ? (calc.subTotal - calc.discount) + shipping : 0;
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

  const msg = `طلب / استفسار جديد من متجر HMA (${orderId})\n` +
    `• العميل: ${name}\n` +
    `• الهاتف: ${phone}\n` +
    `• المدينة / الاستلام: ${cityText}\n` +
    `• الأصناف المطلوبة:\n${cart.map(i => `  - ${i.name} (الكمية: ${i.qty})`).join('\n')}\n` +
    `• نوع الطلب: تسعير وتأكيد توافر (جملة / قطاعي)\n` +
    `• أرقام التواصل المباشر: +${WHATSAPP_MAIN} | +${WHATSAPP_SECONDARY}`;

  window.open(`https://wa.me/${WHATSAPP_MAIN}?text=${encodeURIComponent(msg)}`, '_blank');
  cart = [];
  updateCartUI();
  toggleCart(false);
}

function contactSupport() {
  const useLibya = confirm('اختر رقم خدمة العملاء والمبيعات:\n• اضغط (موافق / OK) للتواصل عبر رقم ليبيا (+218931458549)\n• اضغط (إلغاء / Cancel) للتواصل عبر رقم السودان (+249998040864)');
  const targetNum = useLibya ? WHATSAPP_MAIN : WHATSAPP_SECONDARY;
  window.open(`https://wa.me/${targetNum}?text=${encodeURIComponent('مرحباً قسم المبيعات في شركة HMA، أرغب بالاستفسار عن أسعار الجملة والقطاعي.')}`, '_blank');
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
      <span>${p.name} ${Number(p.price) > 0 ? '(' + p.price + ' د.ل)' : '(حسب الكمية)'}</span>
      <button type="button" style="background:#ef4444;color:#fff;border:none;padding:4px 8px;border-radius:6px;cursor:pointer;" onclick="deleteStoreProduct('${p.id}')">حذف</button>
    </div>
  `).join('');
}

async function saveNewProduct() {
  const name = document.getElementById('pName').value.trim();
  const price = Number(document.getElementById('pPrice').value) || 0;
  if (!name) return alert('يرجى إدخال اسم المنتج.');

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
  alert('تم نشر المنتج وحفظه سحابياً بنجاح!');
}

async function deleteStoreProduct(id) {
  if (!confirm('حذف هذا المنتج نهائياً؟')) return;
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
