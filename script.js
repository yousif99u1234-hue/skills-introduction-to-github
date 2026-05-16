/* ============================================
   HAVEN FURNITURE — JAVASCRIPT
   ============================================ */

// --- Navbar scroll behavior ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// --- Mobile menu ---
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
function closeMobileMenu() {
  mobileMenu.classList.remove('open');
}

// --- Product filters ---
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    productCards.forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !show);
      card.style.animation = show ? 'fadeInUp 0.4s ease forwards' : '';
    });
  });
});

// --- Cart State ---
let cart = [];

function addToCart(btn) {
  const name = btn.dataset.name;
  const price = btn.dataset.price;

  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1, id: Date.now() });
  }

  updateCartUI();
  showToast(`${name} added to cart`);
  btn.textContent = 'Added!';
  setTimeout(() => { btn.textContent = 'Add to Cart'; }, 1400);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const cartItems = document.getElementById('cartItems');
  const cartFooter = document.getElementById('cartFooter');
  const cartCount = document.querySelector('.cart-count');
  const cartTotal = document.getElementById('cartTotal');

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => {
    const num = parseFloat(item.price.replace(/,/g, ''));
    return sum + num * item.qty;
  }, 0);

  if (totalQty > 0) {
    cartCount.textContent = totalQty;
    cartCount.classList.add('visible');
  } else {
    cartCount.classList.remove('visible');
  }

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        <p>Your cart is empty</p>
      </div>`;
    cartFooter.style.display = 'none';
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${item.price} × ${item.qty}</div>
          <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      </div>
    `).join('');
    cartFooter.style.display = 'flex';
    cartTotal.textContent = '$' + totalPrice.toLocaleString('en-US', { minimumFractionDigits: 0 });
  }
}

// --- Cart sidebar toggle ---
const cartOverlay = document.getElementById('cartOverlay');
const cartSidebar = document.getElementById('cartSidebar');

document.querySelector('.cart-btn').addEventListener('click', toggleCart);

function toggleCart() {
  cartOverlay.classList.toggle('open');
  cartSidebar.classList.toggle('open');
  document.body.style.overflow = cartSidebar.classList.contains('open') ? 'hidden' : '';
}

// --- Toast ---
let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2800);
}

// --- Newsletter ---
function handleNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  showToast('Subscribed! Welcome to HAVEN.');
  input.value = '';
}

// --- Contact form ---
function handleContact(e) {
  e.preventDefault();
  showToast('Message sent! We\'ll be in touch within 24 hours.');
  e.target.reset();
}

// --- Scroll reveal animation ---
const revealElements = document.querySelectorAll('.product-card, .testimonial-card, .room-card, .pillar');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${(Array.from(revealElements).indexOf(entry.target) % 3) * 80}ms`;
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});

// --- Smooth close on Escape ---
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (cartSidebar.classList.contains('open')) toggleCart();
    closeMobileMenu();
  }
});
