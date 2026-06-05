import { addAd } from './data.js';

export function renderPost(root) {
  const form = document.createElement('form');
  form.className = 'form';
  form.innerHTML = `
    <h2>Post a New Ad</h2>
    <input class="input" name="title" placeholder="Ad title" required />
    <select class="select" name="category" required>
      <option value="" disabled selected>Select category</option>
      <option value="vehicles">Cars and Vehicles</option>
      <option value="phones">Phones & Tablets</option>
      <option value="computers">Computers & Accessories</option>
      <option value="electronics">Electronics & Appliances</option>
      <option value="realestate">House & Lands</option>
      <option value="jobs">Jobs</option>
      <option value="services">Services</option>
      <option value="furniture">Furniture & Decor</option>
      <option value="fashion">Fashion & Beauty</option>
      <option value="pets">Pets</option>
      <option value="foods">Foods</option>
    </select>
    <textarea class="textarea" name="description" placeholder="Describe what you're selling or offering..." required></textarea>
    <div class="form-row">
      <input class="input" name="price" type="number" placeholder="Price" required />
      <select class="select" name="currency">
        <option value="$">USD ($)</option>
        <option value="៛">KHR (៛)</option>
      </select>
    </div>
    <select class="select" name="location" required>
      <option value="" disabled selected>Select location</option>
      <option value="Phnom Penh">Phnom Penh</option>
      <option value="Siem Reap">Siem Reap</option>
      <option value="Sihanoukville">Sihanoukville</option>
      <option value="Battambang">Battambang</option>
      <option value="Kampot">Kampot</option>
      <option value="Kep">Kep</option>
    </select>
    <select class="select" name="condition">
      <option value="New">New</option>
      <option value="Like New">Like New</option>
      <option value="Good">Good</option>
      <option value="Fair">Fair</option>
    </select>
    <div class="actions">
      <button type="button" class="btn" onclick="window.__navigate('#/')">Cancel</button>
      <button type="submit" class="btn primary">Publish Ad</button>
    </div>
  `;
  root.appendChild(form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);

    const ad = {
      id: crypto.randomUUID(),
      category: data.get('category'),
      title: data.get('title'),
      description: data.get('description'),
      price: Number(data.get('price') || 0),
      currency: data.get('currency') || '$',
      location: data.get('location'),
      condition: data.get('condition'),
      createdAt: new Date().toISOString(),
    };
    addAd(ad);
    window.__navigate(`#/ad/${ad.id}`);
  });
}
