/* ============================================================
   RwandaNest — booking.js
   Booking flow, date calculation, payment
   ============================================================ */

let selectedProperty = null;

async function initBookingPage() {
  const params = new URLSearchParams(window.location.search);
  const propertyId = params.get('id');
  if (!propertyId) return;

  if (!isLoggedIn()) { openModal('auth-modal'); return; }

  const res = await apiGet(`/properties/${propertyId}`);
  if (!res.success) { showToast('Property not found', 'error'); return; }

  selectedProperty = res.data;
  renderPropertySummary(res.data);
  initDatePicker();
}

function renderPropertySummary(p) {
  const el = document.getElementById('booking-property-summary');
  if (!el) return;
  const img = p.images?.[0]?.image_url || 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400';
  el.innerHTML = `
    <div class="booking-prop-img">
      <img src="${img}" alt="${p.title}">
    </div>
    <div class="booking-prop-info">
      <div class="booking-prop-type">${typeLabel(p.type)}</div>
      <h3 class="booking-prop-title">${p.title}</h3>
      <div class="booking-prop-location">📍 ${p.location}</div>
      <div class="booking-prop-rating">⭐ ${Number(p.rating).toFixed(1)} · ${p.review_count} reviews</div>
      <div class="booking-prop-price">
        <span class="price-big">${formatCurrency(p.price_per_night)}</span>
        <span class="price-per">/ night</span>
      </div>
    </div>`;
}

function initDatePicker() {
  const checkinEl  = document.getElementById('book-checkin');
  const checkoutEl = document.getElementById('book-checkout');

  const today = new Date().toISOString().split('T')[0];
  if (checkinEl)  checkinEl.min  = today;
  if (checkoutEl) checkoutEl.min = today;

  [checkinEl, checkoutEl].forEach(el => el?.addEventListener('change', recalcPrice));
}

function recalcPrice() {
  const checkin  = document.getElementById('book-checkin')?.value;
  const checkout = document.getElementById('book-checkout')?.value;
  const guests   = document.getElementById('book-guests')?.value || 1;

  if (!checkin || !checkout || !selectedProperty) return;

  const nights = Math.ceil((new Date(checkout) - new Date(checkin)) / 86400000);
  if (nights <= 0) { showToast('Check-out must be after check-in', 'error'); return; }

  const subtotal   = selectedProperty.price_per_night * nights;
  const commission = subtotal * 0.05;
  const total      = subtotal + commission;

  const breakdown = document.getElementById('price-breakdown');
  if (breakdown) {
    breakdown.innerHTML = `
      <div class="price-row"><span>RWF ${Number(selectedProperty.price_per_night).toLocaleString()} × ${nights} night${nights > 1 ? 's' : ''}</span><span>${formatCurrency(subtotal)}</span></div>
      <div class="price-row"><span>Service fee (5%)</span><span>${formatCurrency(commission)}</span></div>
      <div class="price-row price-row--total"><span><strong>Total</strong></span><span><strong>${formatCurrency(total)}</strong></span></div>`;
  }
}

async function submitBooking(e) {
  e.preventDefault();
  if (!isLoggedIn()) { openModal('auth-modal'); return; }

  const payload = {
    property_id:      selectedProperty.id,
    check_in:         document.getElementById('book-checkin')?.value,
    check_out:        document.getElementById('book-checkout')?.value,
    guests:           document.getElementById('book-guests')?.value || 1,
    payment_method:   document.getElementById('book-payment')?.value || 'momo',
    special_requests: document.getElementById('book-requests')?.value || '',
  };

  if (!payload.check_in || !payload.check_out) { showToast('Please select dates', 'error'); return; }

  const btn = e.target.querySelector('[type=submit]');
  btn.textContent = 'Processing...'; btn.disabled = true;

  const res = await apiPost('/bookings', payload);
  if (res.success) {
    showToast('🎉 Booking confirmed!', 'success');
    // Show confirmation panel
    const confirmPanel = document.getElementById('booking-confirmation');
    if (confirmPanel) {
      confirmPanel.style.display = 'block';
      confirmPanel.innerHTML = `
        <div class="confirm-icon">🎉</div>
        <h2>Booking Confirmed!</h2>
        <p>Your booking ID is <strong>#${res.booking_id}</strong></p>
        <p>Total: <strong>${formatCurrency(res.total_price)}</strong> for ${res.nights} night${res.nights > 1 ? 's' : ''}</p>
        <a href="/pages/user-dashboard.html" class="btn btn--primary btn--lg" style="margin-top:1.5rem">View My Bookings</a>`;
      document.getElementById('booking-form')?.style.setProperty('display', 'none');
    }
  } else {
    showToast(res.message || 'Booking failed', 'error');
    btn.textContent = 'Confirm Booking'; btn.disabled = false;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('booking-form')) {
    initBookingPage();
    document.getElementById('booking-form')?.addEventListener('submit', submitBooking);
    document.getElementById('book-guests')?.addEventListener('change', recalcPrice);
  }
});
