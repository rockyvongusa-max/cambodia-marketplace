// src/home.js
import { getEl } from './utils.js';
import { CATEGORIES, loadAds } from './data.js';

export function renderHome(root) {
  const ads = loadAds();
  const form = getEl(`
    <form class="search" autocomplete="off">
      <input class="input" name="q" placeholder="What are you looking for..." />
      <select class="select" name="category">
        ${CATEGORIES.map(c => `<option value="${c.id}">${c.label}</option>`).join('')}
      </select>
      <select class="select" name="location">
        <option value="">Any location</option>
        <option value="Phnom Penh">Phnom Penh</option>
        <option value="Siem Reap">Siem Reap</option>
      </select>
      <button class="btn primary" type="submit" data-close>Search</button>
    </form>
  `);

  const list = getEl('<div class="grid" id="adGrid"></div>');
  const pagination = getEl('<div class="pagination"></div>');

  let state = {
    query: '',
    category: 'all',
    location: '',
    page: 1,
    pageSize: 6,
  };

  function getFiltered() {
    const q = state.query.trim().toLowerCase();
    return ads.filter((ad) => {
      const matchQuery = !q || [ad.title, ad.description, ad.location].join(' ').toLowerCase().includes(q);
      const matchCategory = state.category === 'all' || ad.category === state.category;
      const matchLocation = !state.location || ad.location === state.location;
      return matchQuery && matchCategory && matchLocation;
    });
  }

  function badge(text) {
    const el = document.createElement('span');
    el.className = 'badge';
    el.textContent = text;
    return el;
  }

  function formatPrice(ad) {
    if (ad.currency === '$') return `$${ad.price.toLocaleString()}`;
    if (ad.currency === '៛') return `${ad.price.toLocaleString()} ៛`;
    return `${ad.price}`;
  }

  function timeAgo(iso) {
    const diff = Date.now() - Date.parse(iso);
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  }

  function renderAds() {
    list.innerHTML = '';
    const filtered = getFiltered();
    const total = Math.max(1, Math.ceil(filtered.length / state.pageSize));
    if (state.page > total) state.page = total;
    const start = (state.page - 1) * state.pageSize;
    const page = filtered.slice(start, start + state.pageSize);

    if (!page.length) {
      list.innerHTML = '<div class="empty">No ads match your filters yet.</div>';
      pagination.innerHTML = '';
      return;
    }

    page.forEach((ad) => {
      const card = Object.assign(document.createElement('article'), { className: 'card', dataset: { route: `#/ad/${ad.id}` } });
      card.innerHTML = `
        <div class="card-body">
          <div class="meta"><span class="condition">${ad.condition || 'Used'}</span><span>${ad.location || ''}</span><span>${timeAgo(ad.createdAt)}</span></div>
          <div class="title">${ad.title}</div>
          <div class="price">${formatPrice(ad)}</div>
        </div>
      `;
      list.appendChild(card);
    });

    pagination.innerHTML = '';
    const prev = document.createElement('button');
    prev.className = 'btn';
    prev.textContent = 'Prev';
    prev.disabled = state.page <= 1;
    prev.addEventListener('click', () => { if (state.page > 1) state.page -= 1; renderAds(); });

    const info = document.createElement('span');
    info.textContent = `Page ${state.page} / ${total}`;

    const next = document.createElement('button');
    next.className = 'btn';
    next.textContent = 'Next';
    next.disabled = state.page >= total;
    next.addEventListener('click', () => { if (state.page < total) state.page += 1; renderAds(); });

    pagination.append(prev, info, next);
  }

  const categoryNav = getEl('<div class="categories" id="categoryNav"></div>');
  CATEGORIES.forEach((cat) => {
    const el = document.createElement('div');
    el.className = 'category';
    el.textContent = cat.label;
    el.dataset.filter = cat.id;
    if (cat.id === 'all') el.classList.add('active');
    categoryNav.appendChild(el);
  });

  categoryNav.addEventListener('click', (e) => {
    const item = e.target.closest('.category');
    if (!item) return;
    categoryNav.querySelectorAll('.category').forEach((x) => x.classList.remove('active'));
    item.classList.add('active');
    state.category = item.dataset.filter;
    state.page = 1;
    renderAds();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    state.query = (data.get('q') || '').trim();
    state.category = data.get('category') || 'all';
    state.location = data.get('location') || '';
    state.page = 1;
    renderAds();
  });

  root.append(form, categoryNav, list, pagination);
  renderAds();
}
