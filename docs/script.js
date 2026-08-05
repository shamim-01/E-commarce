// ---- Product data -----------------------------------------------------
const products = [
  {
    id: 1,
    name: 'Classic Oxford Shirt',
    category: 'men',
    price: 45,
    oldPrice: 60,
    rating: 4.5,
    reviews: 128,
    badge: 'Best Seller',
    img: './images/Casual-T-Shirt.jpg',
  },
  {
    id: 2,
    name: 'Tailored Wool Blazer',
    category: 'men',
    price: 130,
    rating: 4.8,
    reviews: 64,
    img: './images/blezzer.png',
  },
  {
    id: 3,
    name: 'Silk Wrap Dress',
    category: 'women',
    price: 78,
    oldPrice: 95,
    rating: 4.7,
    reviews: 210,
    badge: 'New',
    img: './images/women-dress.png',
  },
  {
    id: 4,
    name: 'High-Waist Trousers',
    category: 'women',
    price: 58,
    rating: 4.4,
    reviews: 96,
    img: './images/woman-pant.png',
  },
  {
    id: 5,
    name: 'Leather Crossbody Bag',
    category: 'accessories',
    price: 89,
    rating: 4.9,
    reviews: 142,
    badge: 'Trending',
    img: './images/bag.png',
  },
  {
    id: 6,
    name: 'Minimalist Wrist Watch',
    category: 'accessories',
    price: 112,
    rating: 4.6,
    reviews: 58,
    img: './images/watch.jpg',
  },
  {
    id: 7,
    name: 'Suede Chelsea Boots',
    category: 'footwear',
    price: 96,
    oldPrice: 120,
    rating: 4.7,
    reviews: 180,
    badge: 'Sale',
    img: './images/shoes.png',
  },
  {
    id: 8,
    name: 'Everyday Canvas Sneakers',
    category: 'footwear',
    price: 52,
    rating: 4.5,
    reviews: 233,
    img: './images/Sneakrs1.jpg',
  },
];

const newArrivals = [
  {
    id: 9,
    name: 'Linen Summer Shirt',
    category: 'men',
    price: 49,
    rating: 4.6,
    reviews: 12,
    badge: 'New',
    img: './images/Shirt.png',
  },
  {
    id: 10,
    name: 'Pleated Midi Skirt',
    category: 'women',
    price: 64,
    rating: 4.5,
    reviews: 9,
    badge: 'New',
    img: './images/women.jpg',
  },
  {
    id: 11,
    name: 'Gold Layer Necklace',
    category: 'accessories',
    price: 38,
    rating: 4.8,
    reviews: 21,
    badge: 'New',
    img: './images/laklace.png',
  },
  {
    id: 12,
    name: 'Retro Runner Sneakers',
    category: 'footwear',
    price: 74,
    rating: 4.4,
    reviews: 15,
    badge: 'New',
    img: './images/sshoes.png',
  },
];

// Combined lookup used by wishlist / quick view (works across both grids)
const allProducts = [...products, ...newArrivals];
function getProductById(id) {
  return allProducts.find(p => p.id === Number(id));
}

function starString(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  let html = '';
  for (let i = 0; i < full; i++) html += '<i class="fas fa-star"></i>';
  if (half) html += '<i class="fas fa-star-half-stroke"></i>';
  const empty = 5 - full - (half ? 1 : 0);
  for (let i = 0; i < empty; i++) html += '<i class="far fa-star"></i>';
  return html;
}

// ---- Wishlist (persisted in localStorage) --------------------------------
let wishlist = [];
try {
  wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]').map(Number);
} catch (e) {
  wishlist = [];
}

function isWishlisted(id) {
  return wishlist.includes(Number(id));
}

function toggleWishlist(id) {
  id = Number(id);
  const idx = wishlist.indexOf(id);
  if (idx > -1) {
    wishlist.splice(idx, 1);
  } else {
    wishlist.push(id);
  }
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  updateWishlistCount();
}

function updateWishlistCount() {
  const el = document.getElementById('wishlist-count');
  if (el) el.textContent = wishlist.length;
}

function productCard(p) {
  const wished = isWishlisted(p.id);
  return `
    <div class="product-card" data-category="${p.category}">
      <div class="product-image-wrap">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <button class="wishlist-btn ${wished ? 'active' : ''}" data-id="${p.id}" aria-label="Toggle wishlist">
          <i class="${wished ? 'fas' : 'far'} fa-heart"></i>
        </button>
        <img src="${p.img}" alt="${p.name}" class="product-image">
        <button class="quickview-btn" data-id="${p.id}">Quick View</button>
      </div>
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <h3 class="product-title">${p.name}</h3>
        <div class="product-price">$${p.price.toFixed(2)}${p.oldPrice ? `<span class="original-price">$${p.oldPrice.toFixed(2)}</span>` : ''}</div>
        <div class="product-rating">${starString(p.rating)}<span>(${p.reviews})</span></div>
        <button class="add-to-cart" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}">Add to Cart</button>
      </div>
    </div>
  `;
}

function renderProducts(list, container) {
  if (!container) return;
  if (list.length === 0) {
    container.innerHTML =
      '<p class="no-results">No products match your search.</p>';
    return;
  }
  container.innerHTML = list.map(productCard).join('');
}

const productsGrid = document.getElementById('products-grid');
const newArrivalsGrid = document.getElementById('new-arrivals-grid');

if (newArrivalsGrid) renderProducts(newArrivals, newArrivalsGrid);

// ---- Filters, live search & sorting (unified state) -----------------------
const filterButtons = document.querySelectorAll('.filter-btn');
let currentFilter = 'all';
let currentSearch = '';
let currentSort = 'default';

function getVisibleProducts() {
  let list =
    currentFilter === 'all'
      ? [...products]
      : products.filter(p => p.category === currentFilter);

  if (currentSearch) {
    list = list.filter(p => p.name.toLowerCase().includes(currentSearch));
  }

  if (currentSort === 'low-high')
    list = [...list].sort((a, b) => a.price - b.price);
  if (currentSort === 'high-low')
    list = [...list].sort((a, b) => b.price - a.price);
  if (currentSort === 'rating')
    list = [...list].sort((a, b) => b.rating - a.rating);

  return list;
}

function applyFiltersAndRender() {
  renderProducts(getVisibleProducts(), productsGrid);
  refreshReveal(productsGrid);
}

// Initial render on page load — plain render only (no refreshReveal here,
// since the reveal/IntersectionObserver setup further down hasn't run yet).
// The reveal system picks these cards up naturally once it initializes below.
if (productsGrid) renderProducts(getVisibleProducts(), productsGrid);

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    applyFiltersAndRender();
  });
});

document.querySelectorAll('.category-card').forEach(card => {
  card.addEventListener('click', e => {
    e.preventDefault();
    const filter = card.dataset.filter;
    currentFilter = filter;
    filterButtons.forEach(b =>
      b.classList.toggle('active', b.dataset.filter === filter),
    );
    applyFiltersAndRender();
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  });
});

// Live search — filters the grid as the user types in the header search box
const searchInputEl = document.querySelector('.search-input');
if (searchInputEl) {
  searchInputEl.addEventListener('input', () => {
    currentSearch = searchInputEl.value.trim().toLowerCase();
    applyFiltersAndRender();
  });
}

// Price / rating sort dropdown — injected next to the category filters
function insertSortDropdown() {
  const filterWrap = document.querySelector('.product-filter');
  if (!filterWrap || document.getElementById('sort-select')) return;

  const sortWrap = document.createElement('div');
  sortWrap.className = 'sort-wrap';
  sortWrap.innerHTML = `
    <select id="sort-select" class="sort-select" aria-label="Sort products">
      <option value="default">Sort: Featured</option>
      <option value="low-high">Price: Low to High</option>
      <option value="high-low">Price: High to Low</option>
      <option value="rating">Top Rated</option>
    </select>
  `;
  filterWrap.insertAdjacentElement('afterend', sortWrap);

  document.getElementById('sort-select').addEventListener('change', e => {
    currentSort = e.target.value;
    applyFiltersAndRender();
  });
}
insertSortDropdown();

// ---- Cart -----------------------------------------------------------------
let cart = [];
const cartSidebar = document.querySelector('.cart-sidebar');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.querySelector('.close-cart');
const overlay = document.getElementById('overlay');
const cartItemsEl = document.querySelector('.cart-items');
const cartCountEl = document.querySelector('.cart-count');
const totalPriceEl = document.querySelector('.total-price');

function openCart() {
  cartSidebar.classList.add('active');
  overlay.classList.add('active');
}

function closeCart() {
  cartSidebar.classList.remove('active');
  overlay.classList.remove('active');
}

function renderCart() {
  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
  } else {
    cartItemsEl.innerHTML = cart
      .map(
        item => `
      <div class="cart-item" data-id="${item.id}">
        <div class="cart-item-info">
          <p class="cart-item-name">${item.name}</p>
          <span class="cart-item-price">$${item.price.toFixed(2)} each</span>
        </div>
        <div class="cart-item-actions">
          <div class="qty-control">
            <button class="qty-btn qty-decrease" data-id="${item.id}" aria-label="Decrease quantity">−</button>
            <span class="qty-value">${item.qty}</span>
            <button class="qty-btn qty-increase" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
          <span class="cart-item-total">$${(item.price * item.qty).toFixed(2)}</span>
          <button class="remove-item" data-id="${item.id}" aria-label="Remove item"><i class="fas fa-trash"></i></button>
        </div>
      </div>`,
      )
      .join('');
  }
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  totalPriceEl.textContent = `$${total.toFixed(2)}`;
  cartCountEl.textContent = count;
}

if (cartBtn) {
  cartBtn.addEventListener('click', e => {
    e.preventDefault();
    openCart();
  });
}
if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
if (overlay) overlay.addEventListener('click', closeCart);

function addToCart(id, name, price, qty = 1) {
  const existing = cart.find(item => item.id === String(id));
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: String(id), name, price, qty });
  }
  renderCart();
}

document.addEventListener('click', e => {
  // Add to cart (product grid buttons)
  if (e.target.closest('.add-to-cart')) {
    const btn = e.target.closest('.add-to-cart');
    addToCart(btn.dataset.id, btn.dataset.name, parseFloat(btn.dataset.price));
    openCart();
  }

  // Cart quantity + / -
  if (e.target.closest('.qty-increase')) {
    const id = e.target.closest('.qty-increase').dataset.id;
    const item = cart.find(i => i.id === id);
    if (item) {
      item.qty += 1;
      renderCart();
    }
  }
  if (e.target.closest('.qty-decrease')) {
    const id = e.target.closest('.qty-decrease').dataset.id;
    const item = cart.find(i => i.id === id);
    if (item) {
      item.qty -= 1;
      if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
      renderCart();
    }
  }

  // Remove item entirely
  if (e.target.closest('.remove-item')) {
    const id = e.target.closest('.remove-item').dataset.id;
    cart = cart.filter(i => i.id !== id);
    renderCart();
  }

  // Wishlist toggle
  const wishBtn = e.target.closest('.wishlist-btn');
  if (wishBtn) {
    const id = wishBtn.dataset.id;
    toggleWishlist(id);
    wishBtn.classList.toggle('active');
    const icon = wishBtn.querySelector('i');
    icon.classList.toggle('far');
    icon.classList.toggle('fas');
  }

  // Quick view open
  const qvBtn = e.target.closest('.quickview-btn');
  if (qvBtn) {
    openQuickView(qvBtn.dataset.id);
  }
});

renderCart();
updateWishlistCount();

// ---- Quick View modal -----------------------------------------------------
function buildQuickViewModal() {
  if (document.querySelector('.quickview-overlay')) return;
  const overlayEl = document.createElement('div');
  overlayEl.className = 'quickview-overlay';
  overlayEl.innerHTML = `
    <div class="quickview-modal">
      <button class="quickview-close" aria-label="Close quick view">&times;</button>
      <div class="quickview-body"></div>
    </div>
  `;
  document.body.appendChild(overlayEl);

  overlayEl.addEventListener('click', e => {
    if (e.target === overlayEl || e.target.closest('.quickview-close')) {
      closeQuickView();
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeQuickView();
  });
}

function closeQuickView() {
  const overlayEl = document.querySelector('.quickview-overlay');
  if (overlayEl) overlayEl.classList.remove('active');
  document.body.style.overflow = '';
}

function openQuickView(id) {
  const p = getProductById(id);
  if (!p) return;

  buildQuickViewModal();
  const overlayEl = document.querySelector('.quickview-overlay');
  const body = overlayEl.querySelector('.quickview-body');

  body.innerHTML = `
    <div class="quickview-image">
      <img src="${p.img}" alt="${p.name}">
    </div>
    <div class="quickview-details">
      <span class="product-category">${p.category}</span>
      <h3>${p.name}</h3>
      <div class="product-rating">${starString(p.rating)}<span>(${p.reviews})</span></div>
      <div class="product-price">$${p.price.toFixed(2)}${p.oldPrice ? `<span class="original-price">$${p.oldPrice.toFixed(2)}</span>` : ''}</div>
      <p class="quickview-desc">Premium quality fabric, a tailored fit, and timeless design — built to look sharp through every season.</p>
      <div class="quickview-qty">
        <button class="qty-btn qv-decrease" aria-label="Decrease quantity">−</button>
        <span class="qv-qty-value">1</span>
        <button class="qty-btn qv-increase" aria-label="Increase quantity">+</button>
      </div>
      <button class="btn btn-primary quickview-add">Add to Cart</button>
    </div>
  `;

  overlayEl.classList.add('active');
  document.body.style.overflow = 'hidden';

  let qvQty = 1;
  const qvQtyEl = body.querySelector('.qv-qty-value');
  body.querySelector('.qv-increase').addEventListener('click', () => {
    qvQty += 1;
    qvQtyEl.textContent = qvQty;
  });
  body.querySelector('.qv-decrease').addEventListener('click', () => {
    qvQty = Math.max(1, qvQty - 1);
    qvQtyEl.textContent = qvQty;
  });
  body.querySelector('.quickview-add').addEventListener('click', () => {
    addToCart(p.id, p.name, p.price, qvQty);
    closeQuickView();
    openCart();
  });
}

// ---- Search box (header toggle) --------------------------------------------
const searchBtn = document.getElementById('search-btn');
const searchBox = document.querySelector('.search-box');

if (searchBtn) {
  searchBtn.addEventListener('click', e => {
    e.preventDefault();
    searchBox.classList.toggle('active');
    if (searchBox.classList.contains('active') && searchInputEl) {
      searchInputEl.focus();
    }
  });
}

// ---- Mobile menu ------------------------------------------------------------
const menuToggle = document.getElementById('menu-toggle');
const navList = document.querySelector('.nav-list');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    navList.style.display = navList.style.display === 'flex' ? 'none' : 'flex';
    navList.style.flexDirection = 'column';
    navList.style.position = 'absolute';
    navList.style.top = '100%';
    navList.style.left = '0';
    navList.style.right = '0';
    navList.style.background = '#ffffff';
    navList.style.padding = '20px 24px';
    navList.style.borderBottom = '1px solid var(--mist)';
    navList.style.gap = '16px';
  });
}

// ---- Countdown timer ---------------------------------------------------
function startCountdown() {
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  if (!hoursEl) return;

  let totalSeconds =
    parseInt(hoursEl.textContent) * 3600 +
    parseInt(minutesEl.textContent) * 60 +
    parseInt(secondsEl.textContent);

  setInterval(() => {
    if (totalSeconds <= 0) {
      totalSeconds = 12 * 3600;
    }
    totalSeconds -= 1;
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    hoursEl.textContent = String(h).padStart(2, '0');
    minutesEl.textContent = String(m).padStart(2, '0');
    secondsEl.textContent = String(s).padStart(2, '0');
  }, 1000);
}
startCountdown();

// ---- Newsletter form --------------------------------------------------
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', e => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input');
    input.value = '';
    const button = newsletterForm.querySelector('button');
    const original = button.textContent;
    button.textContent = 'Subscribed!';
    setTimeout(() => {
      button.textContent = original;
    }, 2200);
  });
}

// ---- Scroll reveal ------------------------------------------------------
const revealTargets = document.querySelectorAll(
  '.section-tag, .section-title, .section-subtitle, .category-card, .product-card, .why-us-card, .testimonial-card, .trust-item, .about-image, .about-content, .deal-card, .deal-info, .newsletter-inner',
);

revealTargets.forEach(el => {
  el.classList.add('reveal');
});

// Stagger cards within the same grid so they cascade in rather than pop together
function staggerGroup(selector, step = 0.08) {
  document.querySelectorAll(selector).forEach(group => {
    Array.from(group.children).forEach((child, i) => {
      if (child.classList.contains('reveal')) {
        child.style.transitionDelay = `${i * step}s`;
      }
    });
  });
}
staggerGroup('.categories-grid');
staggerGroup('.products-grid');
staggerGroup('.why-us-grid');
staggerGroup('.testimonials-grid');
staggerGroup('.trust-grid', 0.06);

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Re-observe product cards whenever the grid is re-rendered by a filter/search/sort
function refreshReveal(container) {
  if (!container) return;
  Array.from(container.children).forEach((child, i) => {
    child.classList.add('reveal');
    child.style.transitionDelay = `${i * 0.06}s`;
    revealObserver.observe(child);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => child.classList.add('in-view')),
    );
  });
}

// ---- Count-up numbers -----------------------------------------------------
function animateCount(el) {
  const raw = el.textContent.trim();
  const match = raw.match(/([\d,]+)(.*)/);
  if (!match) return;
  const target = parseInt(match[1].replace(/,/g, ''), 10);
  const suffix = match[2];
  if (Number.isNaN(target)) return;

  const duration = 1400;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);
    el.textContent = value.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const countObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 },
);

document
  .querySelectorAll('.hero-meta-item span, .stat-item h3')
  .forEach(el => countObserver.observe(el));

// ---- Back to top ------------------------------------------------------------
const backToTop = document.querySelector('.back-to-top');

window.addEventListener('scroll', () => {
  if (!backToTop) return;
  if (window.scrollY > 400) {
    backToTop.classList.add('active');
  } else {
    backToTop.classList.remove('active');
  }
});
if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
