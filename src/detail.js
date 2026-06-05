import { loadAds } from './data.js';

export function renderDetail(root, id) {
  const ads = loadAds();
  const ad = ads.find((item) => item.id === id);
  if (!ad) {
    root.innerHTML = '<div class="detail"><h2>Ad not found</h2><button class="btn" data-route="#/">Back</button></div>';
    return;
  }

  const el = document.createElement('article');
  el.className = 'detail';
  el.innerHTML = `
    <h2>${ad.title || 'Untitled ad'}</h2>
    <div class="price">
      ${ad.currency === '$' ? '$' : ''}${Number(ad.price || 0).toLocaleString()}${ad.currency === '៛' ? ' ៛' : ''}
    </div>
    <div class="meta">
      <span>${ad.category || ''}</span>
      <span>${ad.location || ''}</span>
      <span>${ad.condition || ''}</span>
    </div>
    <p>${ad.description || ''}</p>
    <button class="btn" data-route="#/">Back to Browse</button>
    <button class="btn primary">Contact Seller</button>
  `;
  root.appendChild(el);
}
