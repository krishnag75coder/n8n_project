// Suman Saree Wale - Separate Retail & Wholesale Portals JavaScript

export const CLOTHING_PRODUCTS = [
  {
    id: 'prod-1',
    category: 'saree',
    name: 'Pure Banarasi Silk Saree (Kanjivaram Zari)',
    retailPrice: '₹2,499',
    wholesalePrice: '₹1,499',
    moq: '10 Pcs',
    oldPrice: '₹4,999',
    discount: '50% OFF',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&auto=format&fit=crop&q=80',
    description: 'Traditional royal maroon silk saree with heavy gold zari border work. Perfect for weddings & festive occasions.'
  },
  {
    id: 'prod-2',
    category: 'suit',
    name: 'Designer Anarkali Suit Set (Heavy Dupatta)',
    retailPrice: '₹1,899',
    wholesalePrice: '₹1,199',
    moq: '10 Pcs',
    oldPrice: '₹3,299',
    discount: '42% OFF',
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=500&auto=format&fit=crop&q=80',
    description: 'Premium embroidered Georgette Anarkali suit with matching pants and designer dupatta.'
  },
  {
    id: 'prod-3',
    category: 'gents',
    name: 'Royal Cotton Kurta & Formal Shirt-Pant Combo',
    retailPrice: '₹1,299',
    wholesalePrice: '₹799',
    moq: '15 Pcs',
    oldPrice: '₹2,199',
    discount: '40% OFF',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&auto=format&fit=crop&q=80',
    description: 'Pure cotton gents shirt & trouser set + Festive Kurta collection for men.'
  },
  {
    id: 'prod-4',
    category: 'saree',
    name: 'Chiffon & Georgette Daily Wear Saree',
    retailPrice: '₹799',
    wholesalePrice: '₹449',
    moq: '20 Pcs',
    oldPrice: '₹1,499',
    discount: '46% OFF',
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=500&auto=format&fit=crop&q=80',
    description: 'Lightweight, soft printed chiffon saree with matching unstitched blouse piece.'
  },
  {
    id: 'prod-5',
    category: 'lehenga',
    name: 'Bridal Velvet Lehenga Choli Set',
    retailPrice: '₹4,999',
    wholesalePrice: '₹2,999',
    moq: '5 Pcs',
    oldPrice: '₹9,999',
    discount: '50% OFF',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&auto=format&fit=crop&q=80',
    description: 'Heavy embroidery hand-work bridal lehenga in royal red and gold velvet.'
  },
  {
    id: 'prod-6',
    category: 'gents',
    name: 'Slim Fit Designer Linen Shirt & Trousers',
    retailPrice: '₹999',
    wholesalePrice: '₹599',
    moq: '15 Pcs',
    oldPrice: '₹1,899',
    discount: '47% OFF',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&auto=format&fit=crop&q=80',
    description: 'Breathable linen shirt paired with stretch formal pants for modern gents.'
  }
];

let currentPortal = 'retail'; // 'retail' or 'wholesale'
let cartItems = [];
let appliedDiscount = 0;

document.addEventListener('DOMContentLoaded', () => {
  initPortalSwitcher();
  initRetailPortal();
  initWholesalePortal();
  initCartEngine();
  initWholesaleBookingModal();
  initQuickViewModal();
});

// Toast notification helper
function showToast(message, icon = 'fa-check-circle') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid ${icon}" style="color: var(--ss-gold);"></i> <span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// PORTAL SWITCHER (Retail vs Wholesale)
function initPortalSwitcher() {
  const btnRetail = document.getElementById('btn-portal-retail');
  const btnWholesale = document.getElementById('btn-portal-wholesale');
  const viewRetail = document.getElementById('view-retail-portal');
  const viewWholesale = document.getElementById('view-wholesale-portal');
  const brandTitle = document.getElementById('header-brand-title');
  const headerAppointmentBtn = document.getElementById('btn-header-appointment');

  function switchPortal(portal) {
    currentPortal = portal;
    if (portal === 'retail') {
      if (btnRetail) btnRetail.classList.add('active');
      if (btnWholesale) btnWholesale.classList.remove('active');
      if (viewRetail) viewRetail.style.display = 'block';
      if (viewWholesale) viewWholesale.style.display = 'none';
      if (brandTitle) brandTitle.textContent = 'SUMAN SAREE WALE (Retail)';
      if (headerAppointmentBtn) {
        headerAppointmentBtn.innerHTML = '<i class="fa-solid fa-video"></i> Video Shopping';
        headerAppointmentBtn.onclick = () => openWholesaleBookingModal('retail');
      }
      showToast('Switched to 🛍️ Retail Showroom View');
    } else {
      if (btnWholesale) btnWholesale.classList.add('active');
      if (btnRetail) btnRetail.classList.remove('active');
      if (viewWholesale) viewWholesale.style.display = 'block';
      if (viewRetail) viewRetail.style.display = 'none';
      if (brandTitle) brandTitle.textContent = 'SUMAN SAREE WALE (Wholesale B2B)';
      if (headerAppointmentBtn) {
        headerAppointmentBtn.innerHTML = '<i class="fa-solid fa-boxes-packing"></i> Wholesale Appointment';
        headerAppointmentBtn.onclick = () => openWholesaleBookingModal('wholesale');
      }
      showToast('Switched to 📦 B2B Wholesale & Bulk Supply Portal');
    }
  }

  if (btnRetail) btnRetail.onclick = () => switchPortal('retail');
  if (btnWholesale) btnWholesale.onclick = () => switchPortal('wholesale');
  if (headerAppointmentBtn) headerAppointmentBtn.onclick = () => openWholesaleBookingModal(currentPortal);
}

// RETAIL PORTAL RENDERING
function initRetailPortal() {
  const grid = document.getElementById('retail-products-grid');
  const categoryBtns = document.querySelectorAll('.retail-category-btn');
  const searchInput = document.getElementById('retail-search-input');
  const priceSelect = document.getElementById('retail-price-filter');

  let activeCategory = 'all';

  function renderRetailProducts() {
    if (!grid) return;
    grid.innerHTML = '';

    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const priceFilter = priceSelect ? priceSelect.value : 'all';

    let filtered = CLOTHING_PRODUCTS;

    if (activeCategory !== 'all') {
      filtered = filtered.filter(p => p.category === activeCategory);
    }

    if (query) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
      );
    }

    if (priceFilter !== 'all') {
      filtered = filtered.filter(p => {
        const numericPrice = parseInt(p.retailPrice.replace(/[^\d]/g, ''), 10);
        if (priceFilter === 'under1000') return numericPrice < 1000;
        if (priceFilter === '1000to2500') return numericPrice >= 1000 && numericPrice <= 2500;
        if (priceFilter === 'above2500') return numericPrice > 2500;
        return true;
      });
    }

    filtered.forEach(prod => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-img-wrap">
          <img src="${prod.image}" alt="${prod.name}" class="product-img" />
          <div class="discount-badge">${prod.discount}</div>
          <button class="quick-view-trigger" data-prod-id="${prod.id}">Quick View</button>
        </div>
        <div class="product-body">
          <div class="product-category">${prod.category} retail</div>
          <div class="product-title">${prod.name}</div>
          <div class="product-price-row">
            <div class="price-current">${prod.retailPrice}</div>
            <div class="price-old">${prod.oldPrice}</div>
          </div>
          <button class="btn-add-cart add-retail-bag-btn" data-prod-id="${prod.id}">
            <i class="fa-solid fa-bag-shopping"></i> Add to Shopping Bag
          </button>
        </div>
      `;
      grid.appendChild(card);
    });

    document.querySelectorAll('.add-retail-bag-btn').forEach(btn => {
      btn.onclick = () => addToCart(btn.getAttribute('data-prod-id'), 'retail');
    });

    document.querySelectorAll('.quick-view-trigger').forEach(btn => {
      btn.onclick = () => openQuickView(btn.getAttribute('data-prod-id'));
    });
  }

  categoryBtns.forEach(btn => {
    btn.onclick = () => {
      categoryBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-category');
      renderRetailProducts();
    };
  });

  if (searchInput) searchInput.oninput = renderRetailProducts;
  if (priceSelect) priceSelect.onchange = renderRetailProducts;

  renderRetailProducts();
}

// WHOLESALE PORTAL RENDERING
function initWholesalePortal() {
  const grid = document.getElementById('wholesale-products-grid');
  const categoryBtns = document.querySelectorAll('.wholesale-category-btn');
  const bulkAppointmentBtn = document.getElementById('btn-open-bulk-appointment');

  let activeCategory = 'all';

  function renderWholesaleProducts() {
    if (!grid) return;
    grid.innerHTML = '';

    let filtered = CLOTHING_PRODUCTS;

    if (activeCategory !== 'all') {
      filtered = filtered.filter(p => p.category === activeCategory);
    }

    filtered.forEach(prod => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.style.border = '1px solid var(--ss-gold)';
      card.innerHTML = `
        <div class="product-img-wrap">
          <img src="${prod.image}" alt="${prod.name}" class="product-img" />
          <div class="discount-badge" style="background: linear-gradient(135deg, #d4af37, #800020);">B2B WHOLESALE</div>
          <div class="moq-badge">MOQ: ${prod.moq}</div>
        </div>
        <div class="product-body">
          <div class="product-category" style="color: var(--ss-gold-bright);">${prod.category} bulk supply</div>
          <div class="product-title">${prod.name}</div>
          <div style="font-size: 0.8rem; color: var(--ss-text-muted);">Retail Rate: ${prod.retailPrice}</div>
          <div class="product-price-row">
            <div class="price-current" style="color: var(--wa-green);">${prod.wholesalePrice} <span style="font-size: 0.75rem; font-weight: 500; color: #fff;">/ pc</span></div>
          </div>
          <button class="btn-checkout-wa add-wholesale-bag-btn" data-prod-id="${prod.id}" style="width: 100%; margin-top: 0.4rem; padding: 0.65rem; font-size: 0.85rem;">
            <i class="fa-solid fa-boxes-packing"></i> Order Bulk Parcel (MOQ ${prod.moq})
          </button>
        </div>
      `;
      grid.appendChild(card);
    });

    document.querySelectorAll('.add-wholesale-bag-btn').forEach(btn => {
      btn.onclick = () => addToCart(btn.getAttribute('data-prod-id'), 'wholesale');
    });
  }

  categoryBtns.forEach(btn => {
    btn.onclick = () => {
      categoryBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-category');
      renderWholesaleProducts();
    };
  });

  if (bulkAppointmentBtn) {
    bulkAppointmentBtn.onclick = () => openWholesaleBookingModal('wholesale');
  }

  renderWholesaleProducts();
}

// SHOPPING CART ENGINE & WHATSAPP CHECKOUT
function initCartEngine() {
  const cartDrawer = document.getElementById('cart-drawer');
  const openCartBtn = document.getElementById('btn-open-cart');
  const closeCartBtn = document.getElementById('btn-close-cart');
  const applyPromoBtn = document.getElementById('btn-apply-promo');
  const promoInput = document.getElementById('cart-promo-input');
  const checkoutBtn = document.getElementById('btn-checkout-whatsapp');

  if (openCartBtn) openCartBtn.onclick = () => { if (cartDrawer) cartDrawer.style.display = 'flex'; };
  if (closeCartBtn) closeCartBtn.onclick = () => { if (cartDrawer) cartDrawer.style.display = 'none'; };

  if (applyPromoBtn) {
    applyPromoBtn.onclick = () => {
      const code = promoInput.value.trim().toUpperCase();
      if (code === 'FESTIVE10' || code === 'WHOLESALE10') {
        appliedDiscount = 0.10;
        showToast('Promo Code Applied! 10% Extra Discount');
        updateCartUI();
      } else {
        showToast('Invalid Code. Try FESTIVE10', 'fa-triangle-exclamation');
      }
    };
  }

  if (checkoutBtn) {
    checkoutBtn.onclick = () => {
      if (cartItems.length === 0) {
        showToast('Your Shopping Bag is empty!', 'fa-circle-exclamation');
        return;
      }

      const totalText = document.getElementById('cart-total-price').textContent;
      const portalType = currentPortal === 'wholesale' ? 'B2B WHOLESALE' : 'RETAIL';
      
      let summary = `Namaste Suman Saree Wale (Dibai)! I want to place a ${portalType} Order:\n\n`;
      cartItems.forEach((item, idx) => {
        const itemPrice = currentPortal === 'wholesale' ? item.wholesalePrice : item.retailPrice;
        summary += `${idx + 1}. ${item.name} (${item.qty}x) - ${itemPrice}\n`;
      });
      summary += `\nTotal Amount: ${totalText}\nStore Address: Bada Bazar, Dibai, Bulandshahr - 202393`;

      window.open(`https://wa.me/919876543210?text=${encodeURIComponent(summary)}`, '_blank');
      if (cartDrawer) cartDrawer.style.display = 'none';
      showToast('Opening WhatsApp to send order summary...');
    };
  }
}

function addToCart(productId, mode = 'retail') {
  const prod = CLOTHING_PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  const existing = cartItems.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cartItems.push({ ...prod, qty: 1, mode });
  }

  updateCartUI();
  showToast(`Added ${prod.name} to Bag!`);
}

function updateCartUI() {
  const cartBadge = document.getElementById('cart-badge-count');
  const container = document.getElementById('cart-items-container');
  const totalPriceLabel = document.getElementById('cart-total-price');

  const totalQty = cartItems.reduce((acc, item) => acc + item.qty, 0);
  if (cartBadge) cartBadge.textContent = totalQty;

  if (!container) return;
  container.innerHTML = '';

  if (cartItems.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; color: var(--ss-text-muted); padding: 2rem 0;">
        <i class="fa-solid fa-bag-shopping" style="font-size: 2.5rem; margin-bottom: 0.5rem;"></i>
        <div>Your bag is empty. Add sarees, suits, or gents wear!</div>
      </div>
    `;
    if (totalPriceLabel) totalPriceLabel.textContent = '₹0';
    return;
  }

  let rawTotal = 0;
  cartItems.forEach(item => {
    const pStr = currentPortal === 'wholesale' ? item.wholesalePrice : item.retailPrice;
    const numericPrice = parseInt(pStr.replace(/[^\d]/g, ''), 10);
    rawTotal += numericPrice * item.qty;

    const row = document.createElement('div');
    row.className = 'cart-item-row';
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
      <div style="flex: 1; min-width: 0;">
        <div style="font-size: 0.85rem; font-weight: 700; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${item.name}</div>
        <div style="font-size: 0.8rem; color: var(--ss-gold-bright); font-weight: 700;">${pStr} (${item.qty}x)</div>
      </div>
      <button class="tab-btn remove-cart-item" data-id="${item.id}" style="padding: 0.3rem 0.5rem; color: #ea4335; border: none;">
        <i class="fa-solid fa-trash-can"></i>
      </button>
    `;
    container.appendChild(row);
  });

  const finalTotal = Math.round(rawTotal * (1 - appliedDiscount));
  if (totalPriceLabel) totalPriceLabel.textContent = `₹${finalTotal.toLocaleString('en-IN')}`;

  document.querySelectorAll('.remove-cart-item').forEach(btn => {
    btn.onclick = () => {
      const id = btn.getAttribute('data-id');
      cartItems = cartItems.filter(i => i.id !== id);
      updateCartUI();
    };
  });
}

// WHOLESALE BULK APPOINTMENT MODAL
function initWholesaleBookingModal() {
  const modal = document.getElementById('wholesale-booking-modal');
  const cancelBtn = document.getElementById('btn-cancel-wb-booking');
  const confirmBtn = document.getElementById('btn-confirm-wb-booking');

  if (cancelBtn) cancelBtn.onclick = () => { if (modal) modal.style.display = 'none'; };

  if (confirmBtn) {
    confirmBtn.onclick = () => {
      const name = document.getElementById('wb-name-input').value.trim();
      const firm = document.getElementById('wb-firm-input').value.trim();
      const phone = document.getElementById('wb-phone-input').value.trim();
      const city = document.getElementById('wb-city-input').value.trim();
      const category = document.getElementById('wb-category-select').value;

      if (!name || !phone) {
        showToast('Please fill in your Name & WhatsApp Number', 'fa-triangle-exclamation');
        return;
      }

      if (modal) modal.style.display = 'none';

      const msg = `Namaste Suman Saree Wale (Dibai)! I want to book a Wholesale Bulk Appointment:\n\nName: ${name}\nFirm/Shop: ${firm || 'N/A'}\nCity: ${city || 'N/A'}\nMobile: ${phone}\nCategory Required: ${category}`;
      window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, '_blank');

      showToast(`Wholesale Appointment booked for ${name}! Opening WhatsApp...`);
    };
  }
}

function openWholesaleBookingModal(mode = 'wholesale') {
  const modal = document.getElementById('wholesale-booking-modal');
  if (modal) modal.style.display = 'flex';
}

// QUICK VIEW MODAL
function initQuickViewModal() {
  const modal = document.getElementById('quick-view-modal');
  const closeBtn = document.getElementById('btn-close-qv');
  if (closeBtn) closeBtn.onclick = () => { if (modal) modal.style.display = 'none'; };
}

function openQuickView(productId) {
  const prod = CLOTHING_PRODUCTS.find(p => p.id === productId);
  const modal = document.getElementById('quick-view-modal');
  const title = document.getElementById('qv-title');
  const price = document.getElementById('qv-price');
  const desc = document.getElementById('qv-desc');
  const img = document.getElementById('qv-img');
  const details = document.getElementById('qv-details');
  const addBtn = document.getElementById('qv-add-cart-btn');

  if (!prod || !modal) return;

  const currentPrice = currentPortal === 'wholesale' ? `${prod.wholesalePrice} (Wholesale MOQ ${prod.moq})` : prod.retailPrice;

  if (title) title.textContent = prod.name;
  if (price) price.textContent = currentPrice;
  if (desc) desc.textContent = prod.description;
  if (img) img.src = prod.image;
  if (details) {
    details.innerHTML = `
      ✓ Saree Length / Suit Fabric: Standard Full Set<br/>
      ✓ Retail Rate: ${prod.retailPrice} | Wholesale Rate: ${prod.wholesalePrice}/pc<br/>
      ✓ Location: Suman Saree Wale, Bada Bazar Dibai
    `;
  }

  if (addBtn) {
    addBtn.onclick = () => {
      addToCart(prod.id, currentPortal);
      modal.style.display = 'none';
    };
  }

  modal.style.display = 'flex';
}
