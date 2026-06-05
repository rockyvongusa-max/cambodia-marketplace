// src/main.js
import './style.css';
import { renderHome } from './home.js';
import { renderPost } from './post.js';
import { renderDetail } from './detail.js';

const app = document.getElementById('app');

function getRoute() {
  const hash = location.hash || '#/';
  if (hash.startsWith('#/post')) return { page: 'post', id: hash.split('/')[2] || null };
  if (hash.startsWith('#/ad/')) return { page: 'detail', id: hash.split('/')[2] };
  return { page: 'home' };
}

function navigate(url) {
  location.hash = url;
}

window.__navigate = navigate;

function render() {
  const route = getRoute();
  app.innerHTML = '';

  const header = document.createElement('header');
  header.className = 'topbar';
  header.innerHTML = `
    <div class="brand" data-route="#/">Marketplace</div>
    <div class="header-actions">
      <button class="btn primary" data-route="#/post">POST AD</button>
    </div>
  `;
  app.appendChild(header);

  const main = document.createElement('main');
  main.className = 'container';

  try {
    if (route.page === 'home') {
      renderHome(main);
    } else if (route.page === 'post') {
      renderPost(main);
    } else if (route.page === 'detail') {
      renderDetail(main, route.id);
    }
  } catch (err) {
    main.innerHTML = `<div class="detail"><h2>Page error</h2><pre>${err?.message || String(err)}</pre><button class="btn" data-route="#/">Home</button></div>`;
  }

  app.appendChild(main);

  header.querySelectorAll('[data-route]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(btn.dataset.route);
    });
  });

  main.querySelectorAll('[data-route]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const href = el.dataset.route;
      if (!href) return;
      if (el.tagName === 'A' && el.hasAttribute('href')) e.preventDefault();
      navigate(href);
    });
  });
}

window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', render);
window.addEventListener('load', render);
