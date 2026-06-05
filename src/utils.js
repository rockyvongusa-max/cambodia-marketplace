// src/utils.js
export function getEl(html) {
  const el = document.createElement('div');
  el.innerHTML = html.trim();
  return el.firstElementChild;
}
