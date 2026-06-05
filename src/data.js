// src/data.js
export const CATEGORIES = [
  { id: 'all', label: 'All Category' },
  { id: 'vehicles', label: 'Cars and Vehicles' },
  { id: 'phones', label: 'Phones & Tablets' },
  { id: 'electronics', label: 'Electronics & Appliances' },
  { id: 'realestate', label: 'House & Lands' },
  { id: 'jobs', label: 'Jobs' },
  { id: 'services', label: 'Services' },
  { id: 'furniture', label: 'Furniture & Decor' },
  { id: 'fashion', label: 'Fashion & Beauty' },
  { id: 'pets', label: 'Pets' },
  { id: 'foods', label: 'Foods' },
];

export const LOCATIONS = [
  'Phnom Penh',
  'Siem Reap',
  'Sihanoukville',
  'Battambang',
  'Kampot',
  'Kep',
];

const STORAGE_KEY = 'km_ads';

export function loadAds() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch {
      // fall through to seed
    }
  }
  const seed = [
    {
      id: 'demo-1',
      category: 'phones',
      title: 'Free Delivery iPhone 16 Pro 256g',
      description: 'Brand new iPhone 16 Pro 256GB with full box and warranty. Free delivery within Phnom Penh.',
      price: 1159,
      currency: '$',
      location: 'Phnom Penh',
      condition: 'New',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'demo-2',
      category: 'realestate',
      title: 'Serviced Apartment with Pool and Gym in BKK1',
      description: 'One bedroom serviced apartment, fully furnished, with swimming pool and gym access.',
      price: 500,
      currency: '$',
      location: 'Phnom Penh',
      condition: 'Like New',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
      attributes: { bedrooms: 1, bathrooms: 1, areaM2: 50 },
    },
    {
      id: 'demo-3',
      category: 'jobs',
      title: 'Marketing Officer',
      description: 'Marketing officer role with 1 year+ experience preferred. Full-time position in Phnom Penh.',
      price: 350,
      currency: '$',
      location: 'Phnom Penh',
      condition: 'Full-time',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
      attributes: { jobType: 'Full-time', experience: '1 Year+' },
    },
  ];
  saveAds(seed);
  return seed;
}

export function saveAds(ads) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ads));
}

export function addAd(ad) {
  const ads = loadAds();
  ads.unshift(ad);
  saveAds(ads);
  return ad;
}
