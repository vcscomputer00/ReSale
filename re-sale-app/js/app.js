/* ============================================================
   Re.Sale – Shared UI helpers
   ============================================================ */

/* ── Formatters ── */
function formatINR(n) {
  if (n == null || isNaN(n)) return '—';
  if (n >= 10000000) return '₹ ' + (n / 10000000).toFixed(n % 10000000 === 0 ? 0 : 2) + ' Cr';
  if (n >= 100000)   return '₹ ' + (n / 100000).toFixed(n % 100000 === 0 ? 0 : 1)   + ' L';
  return '₹ ' + n.toLocaleString('en-IN');
}
function formatInt(n) { return (n || 0).toLocaleString('en-IN'); }
function formatDate(d) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}
function daysUntil(dateStr) {
  if (!dateStr) return null;
  const diff = (new Date(dateStr) - new Date()) / (1000 * 60 * 60 * 24);
  return Math.round(diff);
}

/* ── DOM ── */
function $(sel, root) { return (root || document).querySelector(sel); }
function $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }
function el(tag, attrs, children) {
  const n = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    if (k === 'class') n.className = attrs[k];
    else if (k === 'html') n.innerHTML = attrs[k];
    else if (k.startsWith('on')) n.addEventListener(k.slice(2).toLowerCase(), attrs[k]);
    else n.setAttribute(k, attrs[k]);
  }
  if (children) children.forEach(c => n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c));
  return n;
}

/* ── Toast ── */
function toast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast'; t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window.__toastT);
  window.__toastT = setTimeout(() => t.classList.remove('show'), 2400);
}

/* ── Modal helpers ── */
function openModal(id) { const m = document.getElementById(id); if (m) m.classList.add('show'); }
function closeModal(id) { const m = document.getElementById(id); if (m) m.classList.remove('show'); }

/* ── Shortlist UI ── */
function updateShortlistUI() {
  const n = getShortlist().length;
  $$('.shortlist-count').forEach(x => x.textContent = n);
  $$('.shortlist-btn').forEach(btn => {
    const pid = btn.dataset.pid;
    btn.classList.toggle('active', isShortlisted(pid));
    btn.innerHTML = isShortlisted(pid)
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7-4.35-7-10a5 5 0 019-3 5 5 0 019 3c0 5.65-7 10-7 10z"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-4.35-7-10a5 5 0 019-3 5 5 0 019 3c0 5.65-7 10-7 10z"/></svg>';
  });
}
function bindShortlistButtons() {
  $$('.shortlist-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      const pid = btn.dataset.pid;
      const added = toggleShortlist(pid);
      toast(added ? 'Added to shortlist' : 'Removed from shortlist');
      updateShortlistUI();
    });
  });
}

/* ── Property card (shared renderer) ── */
function renderPropertyCard(p) {
  const exec = getExecutiveById(p.executiveId) || EXECUTIVES[0];
  const ratingClass = p.rating === 'A+' ? 'r-aplus' : p.rating === 'A' ? 'r-a' : 'r-bplus';
  const shortlisted = isShortlisted(p.id);
  const heartIcon = shortlisted
    ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7-4.35-7-10a5 5 0 019-3 5 5 0 019 3c0 5.65-7 10-7 10z"/></svg>'
    : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-4.35-7-10a5 5 0 019-3 5 5 0 019 3c0 5.65-7 10-7 10z"/></svg>';
  return `
  <a href="property.html?id=${p.id}" class="listing-card">
    <div class="listing-img" style="background:${p.heroColor || '#1E3A5F'};">
      <div class="listing-img-placeholder">${p.projectName}</div>
      <div class="listing-badge">${p.badge || p.availability}</div>
      <div class="listing-rating">
        <svg viewBox="0 0 12 12" fill="currentColor" width="10" height="10"><polygon points="6,1 7.5,4.5 11,5 8.5,7.5 9,11 6,9.5 3,11 3.5,7.5 1,5 4.5,4.5"/></svg>
        ${p.rating} Rated
      </div>
      ${p.has360 ? `<div class="view-360-tag">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20"/></svg>
        360° View
      </div>` : ''}
      <button class="shortlist-btn ${shortlisted ? 'active' : ''}" data-pid="${p.id}" aria-label="Shortlist">
        ${heartIcon}
      </button>
    </div>
    <div class="listing-body">
      <div class="listing-name">${p.title}</div>
      <div class="listing-loc">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
        ${p.locality}, ${p.city}
      </div>
      <div class="listing-specs">
        <div><span class="spec-val">${formatInt(p.carpetArea)}</span><span class="spec-lbl">Sq. Ft.</span></div>
        <div><span class="spec-val">${p.bhk}</span><span class="spec-lbl">BHK</span></div>
        <div><span class="spec-val">${p.bathrooms}</span><span class="spec-lbl">Baths</span></div>
        <div><span class="spec-val">${p.builtYear}</span><span class="spec-lbl">Built</span></div>
      </div>
      <div class="listing-price">${formatINR(p.askingPrice)} <sub>${p.negotiable ? 'negotiable' : 'fixed'}</sub></div>
      <div class="listing-exec">
        <div class="exec-avatar" style="background:${exec.color};">${exec.initials}</div>
        <div>
          <div class="exec-name">${exec.name}</div>
          <div class="exec-title">${exec.title}</div>
        </div>
        <a href="tel:${exec.phone.replace(/\s/g,'')}" class="exec-call" onclick="event.stopPropagation();">Call</a>
      </div>
    </div>
  </a>`;
}

/* ── Navigation (customer) ── */
function renderCustomerNav(activePage) {
  const shortlistCount = getShortlist().length;
  return `
  <nav class="nav">
    <a href="index.html" class="nav-logo">Re<span>.</span>Sale</a>
    <ul class="nav-links">
      <li><a href="index.html" class="${activePage === 'home' ? 'active' : ''}">Home</a></li>
      <li><a href="browse.html" class="${activePage === 'browse' ? 'active' : ''}">Properties</a></li>
      <li><a href="index.html#why" class="${activePage === 'why' ? 'active' : ''}">Why Re.Sale</a></li>
      <li><a href="index.html#how" class="${activePage === 'how' ? 'active' : ''}">Process</a></li>
      <li><a href="index.html#contact" class="${activePage === 'contact' ? 'active' : ''}">Contact</a></li>
    </ul>
    <div class="nav-actions">
      <a href="shortlist.html" class="nav-icon-btn" aria-label="Shortlist" title="Shortlist">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-4.35-7-10a5 5 0 019-3 5 5 0 019 3c0 5.65-7 10-7 10z"/></svg>
        ${shortlistCount > 0 ? `<span class="badge shortlist-count">${shortlistCount}</span>` : `<span class="badge shortlist-count" style="display:none;">0</span>`}
      </a>
      <a href="admin.html" class="btn-primary btn-sm" style="font-family:var(--font-body);">Staff Login</a>
    </div>
  </nav>`;
}

/* ── Site footer ── */
function renderSiteFooter() {
  return `
  <footer class="site-footer">
    <div class="footer-top">
      <div class="footer-brand">
        <div class="footer-logo">Re<span>.</span>Sale</div>
        <p>Pune's corporate resale brokerage. Structured, transparent, and professional — from first visit to final registration.</p>
      </div>
      <div class="footer-col">
        <h5>Properties</h5>
        <a href="browse.html">All Listings</a>
        <a href="browse.html?bhk=2">2 BHK Homes</a>
        <a href="browse.html?bhk=3">3 BHK Homes</a>
        <a href="browse.html?sort=rating">Investor Picks</a>
      </div>
      <div class="footer-col">
        <h5>Company</h5>
        <a href="index.html#why">About Re.Sale</a>
        <a href="index.html#how">Our Process</a>
        <a href="index.html#contact">List Your Property</a>
        <a href="admin.html">Staff Portal</a>
      </div>
      <div class="footer-col">
        <h5>Contact</h5>
        <a href="tel:+919876543200">+91 98765 43200</a>
        <a href="mailto:hello@re.sale">hello@re.sale</a>
        <a href="#">Baner, Pune – 411045</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Re.Sale. All rights reserved.</span>
      <span>Pune's Most Trusted Resale Brokerage</span>
    </div>
  </footer>`;
}

/* ── Common bootstrap ── */
function mountCustomerShell(activePage) {
  const navEl = document.getElementById('site-nav');
  const footEl = document.getElementById('site-footer');
  if (navEl) navEl.innerHTML = renderCustomerNav(activePage);
  if (footEl) footEl.innerHTML = renderSiteFooter();
  updateShortlistUI();
}

/* ── URL helpers ── */
function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}
