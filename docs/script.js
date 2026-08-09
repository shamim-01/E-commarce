```javascript
// product gula ekhane rakhlam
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
    img: './images/shirt.png'
  },
  {
    id: 2,
    name: 'Tailored Wool Blazer',
    category: 'men',
    price: 130,
    rating: 4.8,
    reviews: 64,
    img: './images/blezzer.png'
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
    img: './images/women-dress.png'
  },
  {
    id: 4,
    name: 'High-Waist Trousers',
    category: 'women',
    price: 58,
    rating: 4.4,
    reviews: 96,
    img: './images/woman-pant.png'
  },
  {
    id: 5,
    name: 'Leather Crossbody Bag',
    category: 'accessories',
    price: 89,
    rating: 4.9,
    reviews: 142,
    badge: 'Trending',
    img: './images/bag.png'
  },
  {
    id: 6,
    name: 'Minimalist Wrist Watch',
    category: 'accessories',
    price: 112,
    rating: 4.6,
    reviews: 58,
    img: './images/watch.jpg'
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
    img: './images/shoes.png'
  },
  {
    id: 8,
    name: 'Everyday Canvas Sneakers',
    category: 'footwear',
    price: 52,
    rating: 4.5,
    reviews: 233,
    img: './images/Sneakrs1.jpg'
  }
];


// new arrival product gula
const newArrivals = [
  {
    id: 9,
    name: 'Linen Summer Shirt',
    category: 'men',
    price: 49,
    rating: 4.6,
    reviews: 12,
    badge: 'New',
    img: './images/Shirt.png'
  },
  {
    id: 10,
    name: 'Pleated Midi Skirt',
    category: 'women',
    price: 64,
    rating: 4.5,
    reviews: 9,
    badge: 'New',
    img: './images/women.jpg'
  },
  {
    id: 11,
    name: 'Gold Layer Necklace',
    category: 'accessories',
    price: 38,
    rating: 4.8,
    reviews: 21,
    badge: 'New',
    img: './images/laklace.png'
  },
  {
    id: 12,
    name: 'Retro Runner Sneakers',
    category: 'footwear',
    price: 74,
    rating: 4.4,
    reviews: 15,
    badge: 'New',
    img: './images/sshoes.png'
  }
];


// duita array er product ekshathe lagbe
const allProducts = [...products, ...newArrivals];

function getProductById(id) {
  return allProducts.find(product => product.id === Number(id));
}


// rating er star gula show korbe
function starString(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;

  let stars = '';

  for (let i = 0; i < fullStars; i++) {
    stars += '<i class="fas fa-star"></i>';
  }

  if (hasHalfStar) {
    stars += '<i class="fas fa-star-half-stroke"></i>';
  }

  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  for (let i = 0; i < emptyStars; i++) {
    stars += '<i class="far fa-star"></i>';
  }

  return stars;
}


// wishlist localStorage e save thakbe
let wishlist = [];

try {
  wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]')
    .map(Number);
} catch (error) {
  wishlist = [];
}

function isWishlisted(id) {
  return wishlist.includes(Number(id));
}

function toggleWishlist(id) {
  id = Number(id);

  const index = wishlist.indexOf(id);

  if (index !== -1) {
    wishlist.splice(index, 1);
  } else {
    wishlist.push(id);
  }

  localStorage.setItem('wishlist', JSON.stringify(wishlist));

  updateWishlistCount();
}

function updateWishlistCount() {
  const wishlistCount = document.getElementById('wishlist-count');

  if (wishlistCount) {
    wishlistCount.textContent = wishlist.length;
  }
}


// product card create korbe
function productCard(product) {
  const wished = isWishlisted(product.id);

  return `
    <div class="product-card" data-category="${product.category}">

      <div class="product-image-wrap">

        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}

        <button
          class="wishlist-btn ${wished ? 'active' : ''}"
          data-id="${product.id}"
          aria-label="Toggle wishlist"
        >
          <i class="${wished ? 'fas' : 'far'} fa-heart"></i>
        </button>

        <img
          src="${product.img}"
          alt="${product.name}"
          class="product-image"
        >

        <button class="quickview-btn" data-id="${product.id}">
          Quick View
        </button>

      </div>

      <div class="product-info">

        <span class="product-category">${product.category}</span>

        <h3 class="product-title">${product.name}</h3>

        <div class="product-price">
          $${product.price.toFixed(2)}

          ${
            product.oldPrice
              ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>`
              : ''
          }
        </div>

        <div class="product-rating">
          ${starString(product.rating)}
          <span>(${product.reviews})</span>
        </div>

        <button
          class="add-to-cart"
          data-id="${product.id}"
          data-name="${product.name}"
          data-price="${product.price}"
        >
          Add to Cart
        </button>

      </div>
    </div>
  `;
}


function renderProducts(list, container) {
  if (!container) return;

  if (list.length === 0) {
    container.innerHTML = '<p>No products match your search.</p>';
    return;
  }

  container.innerHTML = list.map(productCard).join('');
}


// product container
const productsGrid = document.getElementById('products-grid');
const newArrivalsGrid = document.getElementById('new-arrivals-grid');

if (newArrivalsGrid) {
  renderProducts(newArrivals, newArrivalsGrid);
}


// filter and search er jonno kichu variable
const filterButtons = document.querySelectorAll('.filter-btn');

let currentFilter = 'all';
let currentSearch = '';
let currentSort = 'default';


function getVisibleProducts() {
  let productList;

  if (currentFilter === 'all') {
    productList = [...products];
  } else {
    productList = products.filter(
      product => product.category === currentFilter
    );
  }

  // search korle name er sathe match korbe
  if (currentSearch) {
    productList = productList.filter(product =>
      product.name.toLowerCase().includes(currentSearch)
    );
  }

  // price and rating onujayi sort
  if (currentSort === 'low-high') {
    productList.sort((a, b) => a.price - b.price);
  }

  if (currentSort === 'high-low') {
    productList.sort((a, b) => b.price - a.price);
  }

  if (currentSort === 'rating') {
    productList.sort((a, b) => b.rating - a.rating);
  }

  return productList;
}


function applyFiltersAndRender() {
  renderProducts(getVisibleProducts(), productsGrid);

  refreshReveal(productsGrid);
}


// page load hole products show korbe
if (productsGrid) {
  renderProducts(getVisibleProducts(), productsGrid);
}


// filter button click
filterButtons.forEach(button => {
  button.addEventListener('click', () => {

    filterButtons.forEach(btn => {
      btn.classList.remove('active');
    });

    button.classList.add('active');

    currentFilter = button.dataset.filter;

    applyFiltersAndRender();
  });
});


// category card click korle oi category filter hobe
document.querySelectorAll('.category-card').forEach(card => {
  card.addEventListener('click', event => {

    event.preventDefault();

    const filter = card.dataset.filter;

    currentFilter = filter;

    filterButtons.forEach(button => {
      button.classList.toggle(
        'active',
        button.dataset.filter === filter
      );
    });

    applyFiltersAndRender();

    document.getElementById('products').scrollIntoView({
      behavior: 'smooth'
    });
  });
});


// header search
const searchInput = document.querySelector('.search-input');

if (searchInput) {
  searchInput.addEventListener('input', () => {

    currentSearch = searchInput.value.trim().toLowerCase();

    applyFiltersAndRender();
  });
}


// sorting dropdown add korbe
function insertSortDropdown() {
  const filterWrap = document.querySelector('.product-filter');

  if (!filterWrap || document.getElementById('sort-select')) {
    return;
  }

  const sortWrap = document.createElement('div');

  sortWrap.className = 'sort-wrap';

  sortWrap.innerHTML = `
    <select id="sort-select" class="sort-select">
      <option value="default">Sort: Featured</option>
      <option value="low-high">Price: Low to High</option>
      <option value="high-low">Price: High to Low</option>
      <option value="rating">Top Rated</option>
    </select>
  `;

  filterWrap.insertAdjacentElement('afterend', sortWrap);

  const sortSelect = document.getElementById('sort-select');

  sortSelect.addEventListener('change', event => {
    currentSort = event.target.value;
    applyFiltersAndRender();
  });
}

insertSortDropdown();


// cart er kaj
let cart = [];

const cartSidebar = document.querySelector('.cart-sidebar');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.querySelector('.close-cart');
const overlay = document.getElementById('overlay');
const cartItems = document.querySelector('.cart-items');
const cartCount = document.querySelector('.cart-count');
const totalPrice = document.querySelector('.total-price');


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
    cartItems.innerHTML = '<p>Your cart is empty.</p>';
  } else {

    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item" data-id="${item.id}">

        <div class="cart-item-info">
          <p class="cart-item-name">${item.name}</p>
          <span class="cart-item-price">
            $${item.price.toFixed(2)} each
          </span>
        </div>

        <div class="cart-item-actions">

          <div class="qty-control">
            <button
              class="qty-btn qty-decrease"
              data-id="${item.id}"
            >
              −
            </button>

            <span class="qty-value">${item.qty}</span>

            <button
              class="qty-btn qty-increase"
              data-id="${item.id}"
            >
              +
            </button>
          </div>

          <span class="cart-item-total">
            $${(item.price * item.qty).toFixed(2)}
          </span>

          <button
            class="remove-item"
            data-id="${item.id}"
          >
            <i class="fas fa-trash"></i>
          </button>

        </div>
      </div>
    `).join('');
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const count = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  totalPrice.textContent = `$${total.toFixed(2)}`;
  cartCount.textContent = count;
}


if (cartBtn) {
  cartBtn.addEventListener('click', event => {
    event.preventDefault();
    openCart();
  });
}


if (closeCartBtn) {
  closeCartBtn.addEventListener('click', closeCart);
}

if (overlay) {
  overlay.addEventListener('click', closeCart);
}


// cart e product add korbe
function addToCart(id, name, price, qty = 1) {
  const existingItem = cart.find(
    item => item.id === String(id)
  );

  if (existingItem) {
    existingItem.qty += qty;
  } else {
    cart.push({
      id: String(id),
      name,
      price,
      qty
    });
  }

  renderCart();
}


// cart er button gula event delegation diye handle kora
document.addEventListener('click', event => {

  // add to cart
  if (event.target.closest('.add-to-cart')) {

    const button = event.target.closest('.add-to-cart');

    addToCart(
      button.dataset.id,
      button.dataset.name,
      parseFloat(button.dataset.price)
    );

    openCart();
  }


  // quantity barano
  if (event.target.closest('.qty-increase')) {

    const button = event.target.closest('.qty-increase');
    const id = button.dataset.id;

    const item = cart.find(item => item.id === id);

    if (item) {
      item.qty += 1;
      renderCart();
    }
  }


  // quantity komano
  if (event.target.closest('.qty-decrease')) {

    const button = event.target.closest('.qty-decrease');
    const id = button.dataset.id;

    const item = cart.find(item => item.id === id);

    if (item) {
      item.qty -= 1;

      if (item.qty <= 0) {
        cart = cart.filter(item => item.id !== id);
      }

      renderCart();
    }
  }


  // cart theke product remove
  if (event.target.closest('.remove-item')) {

    const button = event.target.closest('.remove-item');
    const id = button.dataset.id;

    cart = cart.filter(item => item.id !== id);

    renderCart();
  }


  // wishlist button
  const wishlistButton = event.target.closest('.wishlist-btn');

  if (wishlistButton) {

    const id = wishlistButton.dataset.id;

    toggleWishlist(id);

    wishlistButton.classList.toggle('active');

    const icon = wishlistButton.querySelector('i');

    icon.classList.toggle('far');
    icon.classList.toggle('fas');
  }


  // quick view open
  const quickViewButton = event.target.closest('.quickview-btn');

  if (quickViewButton) {
    openQuickView(quickViewButton.dataset.id);
  }
});


renderCart();
updateWishlistCount();


// quick view modal
function buildQuickViewModal() {
  if (document.querySelector('.quickview-overlay')) {
    return;
  }

  const quickViewOverlay = document.createElement('div');

  quickViewOverlay.className = 'quickview-overlay';

  quickViewOverlay.innerHTML = `
    <div class="quickview-modal">

      <button class="quickview-close">
        &times;
      </button>

      <div class="quickview-body"></div>

    </div>
  `;

  document.body.appendChild(quickViewOverlay);

  quickViewOverlay.addEventListener('click', event => {

    if (
      event.target === quickViewOverlay ||
      event.target.closest('.quickview-close')
    ) {
      closeQuickView();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeQuickView();
    }
  });
}


function closeQuickView() {
  const quickViewOverlay =
    document.querySelector('.quickview-overlay');

  if (quickViewOverlay) {
    quickViewOverlay.classList.remove('active');
  }

  document.body.style.overflow = '';
}


function openQuickView(id) {
  const product = getProductById(id);

  if (!product) return;

  buildQuickViewModal();

  const quickViewOverlay =
    document.querySelector('.quickview-overlay');

  const body =
    quickViewOverlay.querySelector('.quickview-body');

  body.innerHTML = `
    <div class="quickview-image">
      <img src="${product.img}" alt="${product.name}">
    </div>

    <div class="quickview-details">

      <span class="product-category">
        ${product.category}
      </span>

      <h3>${product.name}</h3>

      <div class="product-rating">
        ${starString(product.rating)}
        <span>(${product.reviews})</span>
      </div>

      <div class="product-price">
        $${product.price.toFixed(2)}

        ${
          product.oldPrice
            ? `<span class="old-price">
                $${product.oldPrice.toFixed(2)}
              </span>`
            : ''
        }
      </div>

      <p class="quickview-desc">
        Premium quality fabric, a tailored fit, and timeless design —
        built to look sharp through every season.
      </p>

      <div class="quickview-qty">

        <button class="qty-btn qv-decrease">
          −
        </button>

        <span class="qv-qty-value">1</span>

        <button class="qty-btn qv-increase">
          +
        </button>

      </div>

      <button class="btn btn-primary quickview-add">
        Add to Cart
      </button>

    </div>
  `;

  quickViewOverlay.classList.add('active');

  document.body.style.overflow = 'hidden';

  let quantity = 1;

  const quantityValue =
    body.querySelector('.qv-qty-value');


  body.querySelector('.qv-increase')
    .addEventListener('click', () => {

      quantity += 1;
      quantityValue.textContent = quantity;
    });


  body.querySelector('.qv-decrease')
    .addEventListener('click', () => {

      quantity = Math.max(1, quantity - 1);
      quantityValue.textContent = quantity;
    });


  body.querySelector('.quickview-add')
    .addEventListener('click', () => {

      addToCart(
        product.id,
        product.name,
        product.price,
        quantity
      );

      closeQuickView();
      openCart();
    });
}


// search icon click korle search box show korbe
const searchBtn = document.getElementById('search-btn');
const searchBox = document.querySelector('.search-box');

if (searchBtn) {
  searchBtn.addEventListener('click', event => {

    event.preventDefault();

    searchBox.classList.toggle('active');

    if (
      searchBox.classList.contains('active') &&
      searchInput
    ) {
      searchInput.focus();
    }
  });
}


// mobile menu
const menuToggle = document.getElementById('menu-toggle');
const navList = document.querySelector('.nav-list');

if (menuToggle) {

  menuToggle.addEventListener('click', () => {

    navList.style.display =
      navList.style.display === 'flex'
        ? 'none'
        : 'flex';

    navList.style.flexDirection = 'column';
    navList.style.position = 'absolute';
    navList.style.top = '100%';
    navList.style.left = '0';
    navList.style.right = '0';
    navList.style.background = '#ffffff';
    navList.style.padding = '20px 24px';
    navList.style.borderBottom =
      '1px solid var(--mist)';
    navList.style.gap = '16px';
  });
}


// countdown timer
function startCountdown() {

  const hours = document.getElementById('hours');
  const minutes = document.getElementById('minutes');
  const seconds = document.getElementById('seconds');

  if (!hours) return;

  let totalSeconds =
    parseInt(hours.textContent) * 3600 +
    parseInt(minutes.textContent) * 60 +
    parseInt(seconds.textContent);

  setInterval(() => {

    if (totalSeconds <= 0) {
      totalSeconds = 12 * 3600;
    }

    totalSeconds--;

    const hourValue =
      Math.floor(totalSeconds / 3600);

    const minuteValue =
      Math.floor((totalSeconds % 3600) / 60);

    const secondValue =
      totalSeconds % 60;

    hours.textContent =
      String(hourValue).padStart(2, '0');

    minutes.textContent =
      String(minuteValue).padStart(2, '0');

    seconds.textContent =
      String(secondValue).padStart(2, '0');

  }, 1000);
}

startCountdown();


// newsletter form
const newsletterForm =
  document.getElementById('newsletter-form');

if (newsletterForm) {

  newsletterForm.addEventListener('submit', event => {

    event.preventDefault();

    const input =
      newsletterForm.querySelector('input');

    const button =
      newsletterForm.querySelector('button');

    input.value = '';

    const oldText = button.textContent;

    button.textContent = 'Subscribed!';

    setTimeout(() => {
      button.textContent = oldText;
    }, 2200);
  });
}


// scroll korle animation ashbe
const revealTargets = document.querySelectorAll(`
  .section-tag,
  .section-title,
  .section-subtitle,
  .category-card,
  .product-card,
  .why-us-card,
  .testimonial-card,
  .trust-item,
  .about-image,
  .about-content,
  .deal-card,
  .deal-info,
  .newsletter-inner
`);

revealTargets.forEach(element => {
  element.classList.add('reveal');
});


function staggerGroup(selector, step = 0.08) {

  document.querySelectorAll(selector).forEach(group => {

    Array.from(group.children).forEach((child, index) => {

      if (child.classList.contains('reveal')) {
        child.style.transitionDelay =
          `${index * step}s`;
      }
    });
  });
}


staggerGroup('.categories-grid');
staggerGroup('.products-grid');
staggerGroup('.why-us-grid');
staggerGroup('.testimonials-grid');
staggerGroup('.trust-grid', 0.06);


// intersection observer diye animation trigger korbo
const revealObserver = new IntersectionObserver(
  entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add('in-view');

        revealObserver.unobserve(entry.target);
      }
    });

  },
  {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  }
);


document.querySelectorAll('.reveal').forEach(element => {
  revealObserver.observe(element);
});


// filter/search korar por new product gula abar observe korbe
function refreshReveal(container) {

  if (!container) return;

  Array.from(container.children).forEach((child, index) => {

    child.classList.add('reveal');

    child.style.transitionDelay =
      `${index * 0.06}s`;

    revealObserver.observe(child);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        child.classList.add('in-view');
      });
    });
  });
}


// number gula 0 theke count kore show korbe
function animateCount(element) {

  const text = element.textContent.trim();

  const match = text.match(/([\d,]+)(.*)/);

  if (!match) return;

  const target =
    parseInt(match[1].replace(/,/g, ''), 10);

  const suffix = match[2];

  if (Number.isNaN(target)) return;

  const duration = 1400;
  const start = performance.now();


  function countUp(now) {

    const progress =
      Math.min((now - start) / duration, 1);

    const eased =
      1 - Math.pow(1 - progress, 3);

    const value =
      Math.round(target * eased);

    element.textContent =
      value.toLocaleString() + suffix;

    if (progress < 1) {
      requestAnimationFrame(countUp);
    }
  }

  requestAnimationFrame(countUp);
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
  {
    threshold: 0.6
  }
);


document
  .querySelectorAll('.hero-meta-item span, .stat-item h3')
  .forEach(element => {
    countObserver.observe(element);
  });


// back to top button
const backToTop =
  document.querySelector('.back-to-top');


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

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

  });
}
```
