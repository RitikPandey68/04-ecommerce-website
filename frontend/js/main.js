// ===================================================
// StyleHub — E-commerce JavaScript
// ===================================================

// ===== PRODUCT DATABASE =====
const products = [
  // Women
  { id:1, name:'Floral Printed Anarkali Kurta', brand:'Biba', category:'women', gender:'women', price:1799, original:3999, rating:4.5, reviews:2341, discount:55, emoji:'👘', badges:['sale'], bestseller:true },
  { id:2, name:'Solid High Waist Jeans', brand:'Levi\'s', category:'women', gender:'women', price:2499, original:4999, rating:4.3, reviews:1876, discount:50, emoji:'👖', badges:['new'], bestseller:false },
  { id:3, name:'Satin Wrap Dress', brand:'Zara', category:'women', gender:'women', price:3299, original:5999, rating:4.7, reviews:987, discount:45, emoji:'👗', badges:['hot'], bestseller:true },
  { id:4, name:'Women\'s Blazer Suit', brand:'H&M', category:'women', gender:'women', price:2899, original:5499, rating:4.2, reviews:654, discount:47, emoji:'🥼', badges:[], bestseller:false },

  // Men
  { id:5, name:'Slim Fit Oxford Shirt', brand:'Van Heusen', category:'men', gender:'men', price:1299, original:2499, rating:4.4, reviews:3211, discount:48, emoji:'👔', badges:['bestseller'], bestseller:true },
  { id:6, name:'Cargo Jogger Pants', brand:'Puma', category:'men', gender:'men', price:1999, original:3499, rating:4.1, reviews:876, discount:43, emoji:'👖', badges:['new'], bestseller:false },
  { id:7, name:'Oversized Graphic Tee', brand:'Adidas', category:'men', gender:'men', price:899, original:1799, rating:4.6, reviews:4521, discount:50, emoji:'👕', badges:['sale','hot'], bestseller:true },
  { id:8, name:'Formal Trouser Set', brand:'Raymond', category:'men', gender:'men', price:3499, original:6999, rating:4.3, reviews:432, discount:50, emoji:'🩱', badges:[], bestseller:false },

  // Shoes
  { id:9, name:'Air Max Running Shoes', brand:'Nike', category:'shoes', gender:'unisex', price:6999, original:11999, rating:4.8, reviews:8765, discount:42, emoji:'👟', badges:['hot','new'], bestseller:true },
  { id:10, name:'Classic Leather Sneakers', brand:'Adidas', category:'shoes', gender:'unisex', price:4999, original:8999, rating:4.5, reviews:3421, discount:44, emoji:'👟', badges:['bestseller'], bestseller:true },
  { id:11, name:'Women\'s Block Heels', brand:'Aldo', category:'shoes', gender:'women', price:2299, original:4499, rating:4.2, reviews:1234, discount:49, emoji:'👠', badges:['sale'], bestseller:false },
  { id:12, name:'Loafer Formal Shoes', brand:'Bata', category:'shoes', gender:'men', price:1799, original:3499, rating:4.0, reviews:876, discount:49, emoji:'👞', badges:[], bestseller:false },

  // Beauty
  { id:13, name:'Matte Liquid Lipstick Set', brand:'Lakme', category:'beauty', gender:'women', price:649, original:1299, rating:4.6, reviews:9876, discount:50, emoji:'💄', badges:['hot','bestseller'], bestseller:true },
  { id:14, name:'Vitamin C Serum', brand:'Plum', category:'beauty', gender:'unisex', price:899, original:1599, rating:4.5, reviews:5432, discount:44, emoji:'🧴', badges:['new'], bestseller:true },
  { id:15, name:'HD Foundation Stick', brand:'NY Bae', category:'beauty', gender:'women', price:499, original:999, rating:4.1, reviews:2341, discount:50, emoji:'🪄', badges:['sale'], bestseller:false },
  { id:16, name:'Men\'s Grooming Kit', brand:'The Man Company', category:'beauty', gender:'men', price:1299, original:2499, rating:4.4, reviews:3210, discount:48, emoji:'🧴', badges:['new'], bestseller:false },

  // Electronics
  { id:17, name:'TWS Earbuds Pro', brand:'Samsung', category:'electronics', gender:'unisex', price:4999, original:9999, rating:4.5, reviews:12432, discount:50, emoji:'🎧', badges:['hot','bestseller'], bestseller:true },
  { id:18, name:'Smart Watch Series 5', brand:'boAt', category:'electronics', gender:'unisex', price:2499, original:5999, rating:4.3, reviews:8765, discount:58, emoji:'⌚', badges:['sale'], bestseller:true },
  { id:19, name:'Portable Power Bank 20K', brand:'Ambrane', category:'electronics', gender:'unisex', price:1299, original:2499, rating:4.4, reviews:5432, discount:48, emoji:'🔋', badges:['new'], bestseller:false },
  { id:20, name:'Mechanical Gaming Keyboard', brand:'Zebronics', category:'electronics', gender:'unisex', price:3499, original:6999, rating:4.2, reviews:2341, discount:50, emoji:'⌨️', badges:[], bestseller:false },

  // Sports
  { id:21, name:'Yoga Mat Premium 6mm', brand:'Puma', category:'sports', gender:'unisex', price:1299, original:2499, rating:4.6, reviews:4321, discount:48, emoji:'🧘', badges:['bestseller'], bestseller:true },
  { id:22, name:'Dumbbell Set 5-25kg', brand:'Kore', category:'sports', gender:'unisex', price:8999, original:15999, rating:4.5, reviews:1234, discount:44, emoji:'🏋️', badges:['hot'], bestseller:false },
  { id:23, name:'Running Sports Shoes', brand:'Nike', category:'sports', gender:'unisex', price:5499, original:9999, rating:4.7, reviews:6789, discount:45, emoji:'🏃', badges:['new','sale'], bestseller:true },

  // Home
  { id:24, name:'Boho Wall Decor Set', brand:'Craftsvilla', category:'home', gender:'unisex', price:899, original:1799, rating:4.3, reviews:876, discount:50, emoji:'🎨', badges:['new'], bestseller:false },
];

// ===== STATE =====
let state = {
  cart: [],
  wishlist: [],
  filters: { categories: [], gender: '', priceMax: 50000, rating: 0, brands: [] },
  sort: 'default',
  view: 'grid',
  page: 1,
  perPage: 12,
  currentView: 'shop'
};

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderFlashSale();
  renderProducts(products);
  startCountdown();
  setupSearch();
  setupAnnouncementClose();
  loadCartFromStorage();
});

// ===== SEARCH =====
function setupSearch() {
  const input = document.getElementById('navSearch');
  input.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    if (query.length > 1) {
      const filtered = products.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.brand.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      );
      renderProducts(filtered);
    } else if (query.length === 0) {
      applyFilters();
    }
  });
}

// ===== ANNOUNCEMENT CLOSE =====
function setupAnnouncementClose() {
  document.getElementById('annClose').addEventListener('click', () => {
    document.querySelector('.top-announcement').style.display = 'none';
  });
}

// ===== HAMBURGER =====
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// ===== FLASH SALE =====
function renderFlashSale() {
  const flashItems = products.filter(p => p.discount >= 48).slice(0, 4);
  document.getElementById('flashSaleGrid').innerHTML = flashItems.map(p => createProductCard(p, true)).join('');
}

// ===== PRODUCT CARDS =====
function createProductCard(p, compact = false) {
  const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? '½' : '');
  const inWishlist = state.wishlist.includes(p.id);
  const badgesHTML = p.badges.slice(0,2).map(b => `<span class="product-badge badge-${b}">${b.toUpperCase()}</span>`).join('');

  return `
    <div class="product-card" onclick="openProductModal(${p.id})">
      <div class="product-image-wrap">
        <div class="product-image">${p.emoji}</div>
        <div class="product-badges">${badgesHTML}</div>
        <button class="wishlist-btn ${inWishlist ? 'wishlisted' : ''}" onclick="toggleWishlist(event, ${p.id})">
          <i class="fa${inWishlist ? 's' : 'r'} fa-heart"></i>
        </button>
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          <span class="stars">${stars}</span>
          <span class="rating-count">(${p.reviews.toLocaleString('en-IN')})</span>
        </div>
        <div class="product-price">
          <span class="price-current">₹${p.price.toLocaleString('en-IN')}</span>
          ${p.original ? `<span class="price-original">₹${p.original.toLocaleString('en-IN')}</span>` : ''}
          ${p.discount ? `<span class="price-discount">${p.discount}% off</span>` : ''}
        </div>
      </div>
      <div class="product-actions">
        <button class="btn-add-cart" onclick="addToCart(event, ${p.id})">
          <i class="fas fa-bag-shopping"></i> Add to Cart
        </button>
        <button class="btn-quick-view" onclick="event.stopPropagation();openProductModal(${p.id})">View</button>
      </div>
    </div>
  `;
}

// ===== RENDER PRODUCTS =====
function renderProducts(productList, page = 1) {
  const start = (page - 1) * state.perPage;
  const paginated = productList.slice(start, start + state.perPage);
  
  document.getElementById('productsCount').textContent = `${productList.length} products found`;
  document.getElementById('productsGrid').innerHTML = paginated.map(p => createProductCard(p)).join('');
  
  // Pagination
  const totalPages = Math.ceil(productList.length / state.perPage);
  document.getElementById('pagination').innerHTML = Array.from({ length: totalPages }, (_, i) => 
    `<button class="page-btn ${i + 1 === page ? 'active' : ''}" onclick="changePage(${i + 1})">${i + 1}</button>`
  ).join('');
  
  state.filteredProducts = productList;
  state.page = page;
}

function changePage(page) {
  renderProducts(state.filteredProducts, page);
  document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
}

// ===== CATEGORY FILTER =====
function showCategory(cat) {
  document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
  
  if (cat === 'all') {
    state.filters.categories = [];
  } else {
    state.filters.categories = [cat];
    // Check the corresponding checkbox
    const checkboxes = document.querySelectorAll('#catFilters input[type="checkbox"]');
    checkboxes.forEach(cb => { cb.checked = cb.value === cat; });
  }
  applyFilters();
}

// ===== APPLY FILTERS =====
function applyFilters() {
  let filtered = [...products];

  // Category filter
  const checkedCats = Array.from(document.querySelectorAll('#catFilters input:checked')).map(cb => cb.value);
  if (checkedCats.length > 0) filtered = filtered.filter(p => checkedCats.includes(p.category));

  // Gender filter
  const gender = document.querySelector('input[name="gender"]:checked')?.value;
  if (gender) filtered = filtered.filter(p => p.gender === gender || p.gender === 'unisex');

  // Price filter
  const priceMax = parseInt(document.getElementById('priceMax').value);
  filtered = filtered.filter(p => p.price <= priceMax);

  // Rating filter
  if (state.filters.rating > 0) filtered = filtered.filter(p => p.rating >= state.filters.rating);

  // Brand filter
  const checkedBrands = Array.from(document.querySelectorAll('.filter-sidebar input[value]:checked:not([name="gender"])'))
    .filter(cb => cb.closest('.filter-group-box') && !['women','men','shoes','beauty','electronics','sports','home'].includes(cb.value))
    .map(cb => cb.value);
  if (checkedBrands.length > 0) filtered = filtered.filter(p => checkedBrands.includes(p.brand));

  // Sort
  const sortVal = document.getElementById('sortSelect').value;
  filtered = sortProducts(filtered, sortVal);

  renderProducts(filtered);
}

function sortProducts(list, sort) {
  const sorted = [...list];
  switch (sort) {
    case 'low': return sorted.sort((a, b) => a.price - b.price);
    case 'high': return sorted.sort((a, b) => b.price - a.price);
    case 'rating': return sorted.sort((a, b) => b.rating - a.rating);
    case 'newest': return sorted.sort((a, b) => b.id - a.id);
    case 'bestseller': return sorted.sort((a, b) => b.bestseller - a.bestseller);
    default: return sorted;
  }
}

function clearFilters() {
  document.querySelectorAll('.filter-sidebar input[type="checkbox"]').forEach(cb => cb.checked = false);
  document.querySelector('input[name="gender"][value=""]').checked = true;
  document.getElementById('priceMax').value = 50000;
  document.getElementById('priceMaxLabel').textContent = '₹50,000';
  state.filters.rating = 0;
  document.querySelectorAll('.rating-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.rating-btn[data-rating="0"]').classList.add('active');
  applyFilters();
}

function setRatingFilter(rating, btn) {
  state.filters.rating = parseFloat(rating);
  document.querySelectorAll('.rating-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  applyFilters();
}

function updatePriceLabel(val) {
  document.getElementById('priceMaxLabel').textContent = '₹' + parseInt(val).toLocaleString('en-IN');
}

function setView(view) {
  state.view = view;
  document.getElementById('viewGrid').classList.toggle('active', view === 'grid');
  document.getElementById('viewList').classList.toggle('active', view === 'list');
  const grid = document.getElementById('productsGrid');
  if (view === 'list') {
    grid.style.gridTemplateColumns = '1fr';
  } else {
    grid.style.gridTemplateColumns = '';
  }
}

function toggleFilterSidebar() {
  document.getElementById('filterSidebar').classList.toggle('open');
}

// ===== PRODUCT MODAL =====
function openProductModal(productId) {
  const p = products.find(x => x.id === productId);
  if (!p) return;

  const modal = document.getElementById('productModal');
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';

  const stars = '★'.repeat(Math.floor(p.rating));
  document.getElementById('productModalContent').innerHTML = `
    <div class="modal-image-side">
      <div style="width:100%;aspect-ratio:3/4;background:linear-gradient(135deg,rgba(168,85,247,0.1),rgba(236,72,153,0.1));border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:8rem">${p.emoji}</div>
    </div>
    <div class="modal-info-side" style="padding:1rem">
      <div style="font-size:0.75rem;color:var(--color-primary);font-weight:600;text-transform:uppercase;margin-bottom:0.5rem">${p.brand}</div>
      <h2 style="font-family:'Playfair Display',serif;font-size:1.5rem;margin-bottom:0.75rem;color:var(--text-primary)">${p.name}</h2>
      <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:1rem">
        <span style="color:#f59e0b;font-size:1rem">${stars}</span>
        <span style="color:var(--text-secondary);font-size:0.875rem">${p.rating} (${p.reviews.toLocaleString('en-IN')} reviews)</span>
      </div>
      <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:1.5rem">
        <span style="font-family:'Playfair Display',serif;font-size:2rem;font-weight:700;color:var(--text-primary)">₹${p.price.toLocaleString('en-IN')}</span>
        ${p.original ? `<span style="font-size:1rem;color:var(--text-muted);text-decoration:line-through">₹${p.original.toLocaleString('en-IN')}</span>` : ''}
        ${p.discount ? `<span style="background:rgba(16,185,129,0.15);color:#10b981;padding:0.25rem 0.75rem;border-radius:50px;font-size:0.8rem;font-weight:600">${p.discount}% OFF</span>` : ''}
      </div>
      <div style="margin-bottom:1.5rem">
        <div style="font-size:0.8rem;color:var(--text-secondary);margin-bottom:0.5rem">Select Size</div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap">
          ${['XS','S','M','L','XL','XXL'].map(s => `<button onclick="this.parentElement.querySelectorAll('button').forEach(b=>b.style.borderColor='rgba(255,255,255,0.08)');this.style.borderColor='var(--color-primary)'" style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);color:var(--text-secondary);padding:0.4rem 0.75rem;border-radius:6px;cursor:pointer;font-size:0.8rem;transition:all 0.2s">${s}</button>`).join('')}
        </div>
      </div>
      <div style="display:flex;gap:1rem;margin-bottom:1rem">
        <button class="btn-add-cart" style="flex:2;padding:0.875rem;font-size:0.95rem" onclick="addToCart(event, ${p.id});closeProductModal()">
          <i class="fas fa-bag-shopping"></i> Add to Cart
        </button>
        <button onclick="toggleWishlist(event, ${p.id})" style="flex:1;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);color:var(--text-secondary);padding:0.875rem;border-radius:var(--radius-md);cursor:pointer;font-size:1rem">
          <i class="fas fa-heart"></i>
        </button>
      </div>
      <div style="font-size:0.8rem;color:var(--color-green)"><i class="fas fa-truck"></i> Free delivery on this item • Easy 30-day returns</div>
    </div>
  `;
}

function closeProductModal() {
  document.getElementById('productModal').style.display = 'none';
  document.body.style.overflow = '';
}

document.getElementById('productModal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('productModal')) closeProductModal();
});

// ===== CART =====
function addToCart(event, productId) {
  event.stopPropagation();
  const p = products.find(x => x.id === productId);
  if (!p) return;
  
  const existing = state.cart.find(item => item.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    state.cart.push({ ...p, qty: 1 });
  }
  
  updateCartUI();
  showToast(`${p.name} added to cart! 🛍️`, 'success');
  saveCartToStorage();
}

function updateCartUI() {
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartBadge').textContent = count;
  document.getElementById('cartItemCount').textContent = `(${count})`;
  renderCartItems();
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  
  if (state.cart.length === 0) {
    container.innerHTML = `<div style="text-align:center;padding:3rem;color:var(--text-muted)"><i class="fas fa-bag-shopping" style="font-size:3rem;margin-bottom:1rem;display:block"></i>Your cart is empty</div>`;
    footer.innerHTML = '';
    return;
  }
  
  container.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-brand">${item.brand}</div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${(item.price * item.qty).toLocaleString('en-IN')}</div>
        <div class="cart-qty">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="remove-item" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
    </div>
  `).join('');
  
  const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 999 ? 0 : 99;
  
  footer.innerHTML = `
    <div class="cart-subtotal"><span>Subtotal</span><span>₹${subtotal.toLocaleString('en-IN')}</span></div>
    <div class="cart-subtotal"><span>Shipping</span><span>${shipping === 0 ? '<span style="color:#10b981">FREE</span>' : '₹' + shipping}</span></div>
    <div class="cart-total"><span>Total</span><span>₹${(subtotal + shipping).toLocaleString('en-IN')}</span></div>
    <button class="btn-checkout" onclick="proceedToCheckout()"><i class="fas fa-lock"></i> Secure Checkout</button>
    <div style="text-align:center;margin-top:0.75rem;font-size:0.7rem;color:var(--text-muted)">🔒 SSL Encrypted • 100% Safe & Secure</div>
  `;
}

function changeQty(productId, delta) {
  const item = state.cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(productId);
  else { updateCartUI(); saveCartToStorage(); }
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(i => i.id !== productId);
  updateCartUI();
  saveCartToStorage();
}

function saveCartToStorage() {
  localStorage.setItem('stylehub_cart', JSON.stringify(state.cart));
}

function loadCartFromStorage() {
  const saved = localStorage.getItem('stylehub_cart');
  if (saved) {
    state.cart = JSON.parse(saved);
    updateCartUI();
  }
}

function switchView(view) {
  if (view === 'cart') {
    document.getElementById('cartOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
    renderCartItems();
  } else {
    document.getElementById('cartOverlay').classList.remove('open');
    document.body.style.overflow = '';
  }
}

function proceedToCheckout() {
  if (state.cart.length === 0) { showToast('Your cart is empty!', 'warning'); return; }
  showToast('Redirecting to checkout...', 'info');
  setTimeout(() => { switchView('shop'); showToast('Payment gateway integration required for production', 'info'); }, 1500);
}

// ===== WISHLIST =====
function toggleWishlist(event, productId) {
  event.stopPropagation();
  const idx = state.wishlist.indexOf(productId);
  if (idx === -1) {
    state.wishlist.push(productId);
    showToast('Added to wishlist ❤️', 'success');
  } else {
    state.wishlist.splice(idx, 1);
    showToast('Removed from wishlist', 'info');
  }
  document.getElementById('wishlistBadge').textContent = state.wishlist.length;
  applyFilters();
}

// ===== AUTH MODAL =====
function openAuth() {
  document.getElementById('authOverlay').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeAuth() {
  document.getElementById('authOverlay').style.display = 'none';
  document.body.style.overflow = '';
}

document.getElementById('authOverlay').addEventListener('click', (e) => {
  if (e.target === document.getElementById('authOverlay')) closeAuth();
});

function switchAuthTab(tab, btn) {
  document.getElementById('authLoginForm').style.display = tab === 'login' ? 'block' : 'none';
  document.getElementById('authRegForm').style.display = tab === 'register' ? 'block' : 'none';
  document.querySelectorAll('.auth-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// ===== COUNTDOWN =====
function startCountdown() {
  let endTime = new Date().getTime() + 6 * 60 * 60 * 1000 + 30 * 60 * 1000;
  
  setInterval(() => {
    const now = new Date().getTime();
    const diff = Math.max(0, endTime - now);
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    
    document.getElementById('cdHours').textContent = String(h).padStart(2, '0');
    document.getElementById('cdMins').textContent = String(m).padStart(2, '0');
    document.getElementById('cdSecs').textContent = String(s).padStart(2, '0');
    
    if (diff <= 0) endTime = new Date().getTime() + 6 * 60 * 60 * 1000;
  }, 1000);
}

// ===== TOAST =====
function showToast(msg, type = 'info') {
  const existing = document.querySelector('.s-toast');
  if (existing) existing.remove();
  const colors = { success:'#10b981', error:'#ef4444', info:'#a855f7', warning:'#f59e0b' };
  const toast = document.createElement('div');
  toast.className = 's-toast';
  toast.style.cssText = `position:fixed;bottom:2rem;right:2rem;z-index:9999;background:#0d0d1a;border:1px solid ${colors[type]}40;border-left:3px solid ${colors[type]};border-radius:12px;padding:0.875rem 1.5rem;font-size:0.875rem;color:#f1f5f9;box-shadow:0 8px 32px rgba(0,0,0,0.6);animation:slideIn 0.3s ease;max-width:320px`;
  toast.textContent = msg;
  document.body.appendChild(toast);
  
  const style = document.createElement('style');
  style.textContent = '@keyframes slideIn{from{opacity:0;transform:translateX(100%)}to{opacity:1;transform:translateX(0)}}';
  document.head.appendChild(style);
  setTimeout(() => toast.remove(), 3500);
}
