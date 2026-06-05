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
    <button class="btn primary" data-route="#/post">POST AD</button>
  `;
  app.appendChild(header);

  const main = document.createElement('main');
  main.className = 'container';

  if (route.page === 'home') {
    renderHome(main);
  } else if (route.page === 'post') {
    renderPost(main);
  } else if (route.page === 'detail') {
    renderDetail(main, route.id);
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
      if (el.tagName === 'A' && el.hasAttribute('href')) {
        e.preventDefault();
      }
      navigate(href);
    });
  });
}

window.addEventListener('hashchange', render);
window.addEventListener('load', render);
