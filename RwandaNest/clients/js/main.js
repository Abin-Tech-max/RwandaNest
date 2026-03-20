/* ============================================================
   RwandaNest — main.js
   Global state, API helpers, components
   ============================================================ */

const API = 'http://localhost:3000/api';

// ── State ──────────────────────────────────────────────────
const App = {
  token: localStorage.getItem('rn_token'),
  user: JSON.parse(localStorage.getItem('rn_user') || 'null'),
  lang: localStorage.getItem('rn_lang') || 'en',
  favorites: new Set(JSON.parse(localStorage.getItem('rn_favs') || '[]')),
};

// ── i18n ────────────────────────────────────────────────────
const translations = {
  en: {
    search_placeholder: 'Where in Rwanda?',
    checkin: 'Check-in',
    checkout: 'Check-out',
    guests: 'Guests',
    search: 'Search',
    book_now: 'Book Now',
    view_details: 'View Details',
    per_night: 'per night',
    login: 'Log in',
    register: 'Register',
    logout: 'Logout',
    featured: 'Featured',
    loading: 'Loading...',
    no_results: 'No properties found',
    hello: 'Hello',
  },
  fr: {
    search_placeholder: 'Où au Rwanda?',
    checkin: 'Arrivée',
    checkout: 'Départ',
    guests: 'Voyageurs',
    search: 'Rechercher',
    book_now: 'Réserver',
    view_details: 'Voir détails',
    per_night: 'par nuit',
    login: 'Connexion',
    register: "S'inscrire",
    logout: 'Déconnexion',
    featured: 'En vedette',
    loading: 'Chargement...',
    no_results: 'Aucune propriété',
    hello: 'Bonjour',
  },
  rw: {
    search_placeholder: 'Hehe mu Rwanda?',
    checkin: 'Kwinjira',
    checkout: 'Gusohoka',
    guests: 'Inzitizi',
    search: 'Shakisha',
    book_now: 'Bika',
    view_details: 'Reba byinshi',
    per_night: 'ku joro',
    login: 'Injira',
    register: 'Iyandikishe',
    logout: 'Sohoka',
    featured: 'Ibizwi',
    loading: 'Gufungura...',
    no_results: 'Nta hantu',
    hello: 'Muraho',
  },
  sw: {
    search_placeholder: 'Wapi Rwanda?',
    checkin: 'Kuingia',
    checkout: 'Kutoka',
    guests: 'Wageni',
    search: 'Tafuta',
    book_now: 'Hifadhi',
    view_details: 'Angalia',
    per_night: 'kwa usiku',
    login: 'Ingia',
    register: 'Jisajili',
    logout: 'Toka',
    featured: 'Maarufu',
    loading: 'Inapakia...',
    no_results: 'Hakuna mali',
    hello: 'Habari',
  },
};

function t(key) {
  return (translations[App.lang] || translations.en)[key] || key;
}

// ── API Helpers ─────────────────────────────────────────────
async function apiFetch(endpoint, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (App.token) headers['Authorization'] = `Bearer ${App.token}`;
  try {
    const res = await fetch(`${API}${endpoint}`, { ...options, headers });
    const data = await res.json();
    return data;
  } catch (err) {
    console.error('API Error:', err);
    return { success: false, message: 'Network error' };
  }
}

async function apiGet(endpoint)               { return apiFetch(endpoint); }
async function apiPost(endpoint, body)        { return apiFetch(endpoint, { method: 'POST', body: JSON.stringify(body) }); }
async function apiPatch(endpoint, body = {})  { return apiFetch(endpoint, { method: 'PATCH', body: JSON.stringify(body) }); }
async function apiDelete(endpoint)            { return apiFetch(endpoint, { method: 'DELETE' }); }

// ── Auth Helpers ────────────────────────────────────────────
function setAuth(token, user) {
  App.token = token;
  App.user = user;
  localStorage.setItem('rn_token', token);
  localStorage.setItem('rn_user', JSON.stringify(user));
}

function clearAuth() {
  App.token = null;
  App.user = null;
  localStorage.removeItem('rn_token');
  localStorage.removeItem('rn_user');
}

function isLoggedIn() { return !!App.token; }
function isRole(role) { return App.user?.role === role; }

// ── Navbar Scroll Behavior ───────────────────────────────────
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  const onScroll = () => {
    if (window.scrollY > 60) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // Update nav based on auth
  const navLogin    = document.getElementById('nav-login');
  const navRegister = document.getElementById('nav-register');
  const navProfile  = document.getElementById('nav-profile');

  if (isLoggedIn() && App.user) {
    if (navLogin)    navLogin.style.display    = 'none';
    if (navRegister) navRegister.style.display = 'none';
    if (navProfile)  {
      navProfile.style.display = 'flex';
      navProfile.querySelector('.nav-user-name').textContent = App.user.name.split(' ')[0];
    }
  }

  // Hamburger
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');
  hamburger?.addEventListener('click', () => navLinks?.classList.toggle('nav-links--open'));

  // Language switcher
  const langSelect = document.querySelector('.lang-select');
  if (langSelect) {
    langSelect.value = App.lang;
    langSelect.addEventListener('change', (e) => {
      App.lang = e.target.value;
      localStorage.setItem('rn_lang', App.lang);
      // Simple re-render placeholder
      document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.dataset.i18n);
      });
    });
  }
}

// ── Toast Notifications ──────────────────────────────────────
function showToast(message, type = 'default', duration = 3500) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { default: '🏨', success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'none';
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(40px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ── Modal System ─────────────────────────────────────────────
function openModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.remove('open'); document.body.style.overflow = ''; }
}
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) closeModal(e.target.id);
  if (e.target.closest('[data-modal-open]')) openModal(e.target.closest('[data-modal-open]').dataset.modalOpen);
  if (e.target.closest('[data-modal-close]')) closeModal(e.target.closest('[data-modal-close]').dataset.modalClose);
});

// ── Property Card Builder ────────────────────────────────────
function buildPropertyCard(p) {
  const isFav = App.favorites.has(p.id);
  const amenities = typeof p.amenities === 'string' ? JSON.parse(p.amenities || '[]') : (p.amenities || []);
  const price = Number(p.price_per_night).toLocaleString();
  const img = p.primary_image || `https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600`;

  return `
  <article class="property-card" data-id="${p.id}">
    <div class="card-image">
      <img src="${img}" alt="${p.title}" loading="lazy">
      ${p.is_featured ? '<span class="card-badge card-badge--featured">⭐ Featured</span>' : ''}
      <button class="card-wishlist ${isFav ? 'active' : ''}" data-fav="${p.id}" title="Save">
        ${isFav ? '❤️' : '🤍'}
      </button>
    </div>
    <div class="card-body">
      <div class="card-type">${typeLabel(p.type)}</div>
      <h4 class="card-title">${p.title}</h4>
      <div class="card-location">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-8-7.5-8-12a8 8 0 0116 0c0 4.5-8 12-8 12z"/><circle cx="12" cy="9" r="3"/></svg>
        ${p.location || p.city}
      </div>
      <div class="card-footer">
        <div class="card-price">
          <span class="price-amount">RWF ${price}</span>
          <span class="price-unit">/ night</span>
        </div>
        <div class="card-rating">
          <span class="star">★</span>
          <span>${Number(p.rating || 0).toFixed(1)}</span>
          <span class="rating-count">(${p.review_count || 0})</span>
        </div>
      </div>
    </div>
    <div class="card-actions">
      <a href="/pages/room.html?id=${p.id}" class="btn btn--outline btn--sm">View</a>
      <a href="/pages/booking.html?id=${p.id}" class="btn btn--primary btn--sm">Book Now</a>
    </div>
  </article>`;
}

function typeLabel(type) {
  const labels = { guest_house: '🏡 Guest House', hotel: '🏨 Hotel', apartment: '🏢 Apartment', villa: '🌴 Villa' };
  return labels[type] || type;
}

// ── Favorites ────────────────────────────────────────────────
document.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-fav]');
  if (!btn) return;
  if (!isLoggedIn()) { openModal('auth-modal'); return; }
  const id = parseInt(btn.dataset.fav);
  if (App.favorites.has(id)) {
    await apiDelete(`/wishlist/${id}`);
    App.favorites.delete(id);
    btn.innerHTML = '🤍';
    btn.classList.remove('active');
    showToast('Removed from favorites', 'info');
  } else {
    await apiPost(`/wishlist/${id}`);
    App.favorites.add(id);
    btn.innerHTML = '❤️';
    btn.classList.add('active');
    showToast('Saved to favorites ❤️', 'success');
  }
  localStorage.setItem('rn_favs', JSON.stringify([...App.favorites]));
});

// ── Login/Register Modal ─────────────────────────────────────
async function handleLogin(e) {
  e.preventDefault();
  const email    = document.getElementById('login-email')?.value;
  const password = document.getElementById('login-password')?.value;
  if (!email || !password) return showToast('Please fill all fields', 'error');

  const btn = e.target.querySelector('[type=submit]');
  btn.textContent = 'Signing in...'; btn.disabled = true;

  const res = await apiPost('/auth/login', { email, password });
  if (res.success) {
    setAuth(res.token, res.user);
    closeModal('auth-modal');
    showToast(`Welcome back, ${res.user.name.split(' ')[0]}! 👋`, 'success');
    setTimeout(() => {
      if (res.user.role === 'admin') window.location.href = '/pages/admin-dashboard.html';
      else if (res.user.role === 'company') window.location.href = '/pages/host-dashboard.html';
      else window.location.href = '/pages/user-dashboard.html';
    }, 800);
  } else {
    showToast(res.message || 'Login failed', 'error');
    btn.textContent = 'Sign In'; btn.disabled = false;
  }
}

async function handleRegister(e) {
  e.preventDefault();
  const data = {
    name:     document.getElementById('reg-name')?.value,
    email:    document.getElementById('reg-email')?.value,
    password: document.getElementById('reg-password')?.value,
    role:     document.getElementById('reg-role')?.value || 'user',
    phone:    document.getElementById('reg-phone')?.value,
  };
  if (!data.name || !data.email || !data.password) return showToast('Please fill all fields', 'error');

  const btn = e.target.querySelector('[type=submit]');
  btn.textContent = 'Creating account...'; btn.disabled = true;

  const res = await apiPost('/auth/register', data);
  if (res.success) {
    showToast('Account created! Please log in.', 'success');
    document.querySelector('.modal-tab[data-tab="login"]')?.click();
    btn.textContent = 'Create Account'; btn.disabled = false;
  } else {
    showToast(res.message || 'Registration failed', 'error');
    btn.textContent = 'Create Account'; btn.disabled = false;
  }
}

function handleLogout() {
  clearAuth();
  showToast('Logged out successfully', 'info');
  setTimeout(() => window.location.href = '/', 600);
}

// ── Modal Tab Switching ──────────────────────────────────────
document.addEventListener('click', (e) => {
  if (!e.target.classList.contains('modal-tab')) return;
  const tab  = e.target.dataset.tab;
  const modal = e.target.closest('.modal');
  modal?.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
  modal?.querySelectorAll('.tab-panel').forEach(p => p.style.display = 'none');
  e.target.classList.add('active');
  modal?.querySelector(`#panel-${tab}`)?.style.setProperty('display', 'block');
});

// ── Format Helpers ────────────────────────────────────────────
function formatDate(d) { return new Date(d).toLocaleDateString('en-RW', { year: 'numeric', month: 'short', day: 'numeric' }); }
function formatCurrency(n) { return `RWF ${Number(n).toLocaleString()}`; }
function formatStar(n) { return '★'.repeat(Math.round(n)) + '☆'.repeat(5 - Math.round(n)); }

// ── Init ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();

  // Attach login form
  document.getElementById('login-form')?.addEventListener('submit', handleLogin);
  document.getElementById('register-form')?.addEventListener('submit', handleRegister);
  document.getElementById('logout-btn')?.addEventListener('click', handleLogout);

  // Auto-open auth modal on protected pages
  const protectedPages = ['user-dashboard', 'booking', 'wishlist', 'notifications'];
  const currentPage = window.location.pathname.split('/').pop().replace('.html', '');
  if (protectedPages.some(p => currentPage.includes(p)) && !isLoggedIn()) {
    openModal('auth-modal');
  }
});
