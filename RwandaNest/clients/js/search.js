/* ============================================================
   RwandaNest — search.js
   Search, filters, infinite scroll
   ============================================================ */

let currentPage = 1;
let currentFilters = {};
let isLoading = false;

async function loadProperties(filters = {}, append = false) {
  if (isLoading) return;
  isLoading = true;

  const grid = document.getElementById('properties-grid');
  const loader = document.getElementById('load-more-btn');

  if (!append) {
    grid.innerHTML = Array(6).fill(`<div class="skeleton skeleton-card"></div>`).join('');
    currentPage = 1;
  }

  const params = new URLSearchParams({ ...filters, page: currentPage, limit: 9 }).toString();
  const res = await apiGet(`/properties?${params}`);

  if (!append) grid.innerHTML = '';

  if (!res.success || !res.data?.length) {
    if (!append) grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:4rem;color:var(--muted)">
        <div style="font-size:3rem;margin-bottom:1rem">🏠</div>
        <h3>No properties found</h3>
        <p>Try adjusting your search filters</p>
      </div>`;
    if (loader) loader.style.display = 'none';
    isLoading = false;
    return;
  }

  res.data.forEach(p => {
    grid.insertAdjacentHTML('beforeend', buildPropertyCard(p));
  });

  if (loader) {
    loader.style.display = res.page < res.pages ? 'flex' : 'none';
  }

  currentPage++;
  isLoading = false;
}

function collectFilters() {
  return {
    city:      document.getElementById('filter-city')?.value     || '',
    type:      document.getElementById('filter-type')?.value     || '',
    min_price: document.getElementById('filter-min')?.value      || '',
    max_price: document.getElementById('filter-max')?.value      || '',
    guests:    document.getElementById('filter-guests')?.value   || '',
    sort:      document.getElementById('filter-sort')?.value     || 'newest',
  };
}

function initSearchPage() {
  // Parse URL params
  const params = new URLSearchParams(window.location.search);
  if (params.get('city')) {
    const cityInput = document.getElementById('filter-city');
    if (cityInput) cityInput.value = params.get('city');
  }

  currentFilters = collectFilters();
  loadProperties(currentFilters);

  // Filter listeners
  document.querySelectorAll('.filter-control').forEach(el => {
    el.addEventListener('change', () => {
      currentFilters = collectFilters();
      loadProperties(currentFilters);
    });
  });

  // Price range
  const priceRange = document.getElementById('price-range');
  const priceLabel = document.getElementById('price-label');
  priceRange?.addEventListener('input', () => {
    if (priceLabel) priceLabel.textContent = `RWF ${Number(priceRange.value).toLocaleString()}`;
    currentFilters.max_price = priceRange.value;
  });

  // Load more
  document.getElementById('load-more-btn')?.addEventListener('click', () => {
    loadProperties(currentFilters, true);
  });

  // Category pills
  document.querySelectorAll('.cat-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const type = pill.dataset.type || '';
      currentFilters.type = type;
      loadProperties(currentFilters);
    });
  });

  // Search bar submission
  const searchForm = document.getElementById('main-search-form');
  searchForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const location = document.getElementById('search-location')?.value;
    const checkin  = document.getElementById('search-checkin')?.value;
    const checkout = document.getElementById('search-checkout')?.value;
    const guests   = document.getElementById('search-guests')?.value;
    const url = `/pages/search.html?city=${location}&checkin=${checkin}&checkout=${checkout}&guests=${guests}`;
    window.location.href = url;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('properties-grid')) initSearchPage();
});
