
const SUPABASE_URL = 'https://aywszcrqtyeczrjfzeli.supabase.co';
const SUPABASE_KEY = 'sb_publishable_xxgHwaHlJFviVv1u9NmRVw_MsoH90KJ';

const money = n =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(Number(n) || 0);

let products = [];
let cart = JSON.parse(localStorage.getItem('shopmart-cart') || '{}');
let category = 'all';
let query = '';
let sort = 'featured';

const $ = id => document.getElementById(id);

async function init() {
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/products?select=*&is_active=eq.true`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`
        }
      }
    );

    if (!res.ok) throw new Error(`Supabase error: ${res.status}`);

    products = await res.json();
    renderProducts();

  } catch (error) {
    console.error('ShopMart loading error:', error);
    $('productGrid').innerHTML =
      '<div class="empty">Unable to load products. Please try again later.</div>';
  }

  renderCount();

  $('search').addEventListener('input', e => {
    query = e.target.value.toLowerCase();
    renderProducts();
  });

  $('sort').addEventListener('change', e => {
    sort = e.target.value;
    renderProducts();
  });

  document.querySelectorAll('[data-cat]').forEach(button => {
    button.addEventListener('click', () => {
      category = button.dataset.cat;

      document.querySelectorAll('[data-cat]').forEach(item => {
        item.classList.toggle('active', item === button);
      });

      renderProducts();
    });
  });

  $('cartBtn').onclick = openCart;

  $('closeCart').onclick = () => {
    $('drawer').classList.remove('open');
  };

 $('checkoutBtn').onclick = () => {
  const cartItems = Object.values(cart).reduce(
    (total, quantity) => total + quantity, 0
  );

  if (cartItems === 0) {
    alert('Your cart is empty.');
    return;
  }

  window.location.href = 'checkout.html';
};
}

function renderProducts() {
  let list = products.filter(p =>
    (category === 'all' || p.category === category) &&
    (
      (p.title || '').toLowerCase().includes(query) ||
      (p.description || '').toLowerCase().includes(query)
    )
  );

  if (sort === 'low') list.sort((a, b) => Number(a.price) - Number(b.price));
  if (sort === 'high') list.sort((a, b) => Number(b.price) - Number(a.price));
  if (sort === 'name') list.sort((a, b) => a.title.localeCompare(b.title));

  $('productGrid').innerHTML = list.length
    ? list.map(p => `
      <article class="card">
        <a href="product.html?id=${encodeURIComponent(p.id)}">
          <img src="${p.image}" alt="${p.title}" loading="lazy">
        </a>
        <div class="card-body">
          <span class="tag">${p.category}</span>
          <a href="product.html?id=${encodeURIComponent(p.id)}">
            <h3>${p.title}</h3>
          </a>
          <div class="price">${money(p.price)}</div>
          <div class="card-foot">
            <span class="stock">${p.availability === 'in_stock' ? 'In stock' : 'Currently unavailable'}</span>
            <button class="add" onclick="add('${p.id}')"
              ${p.availability !== 'in_stock' ? 'disabled' : ''}>
              Add to cart
            </button>
          </div>
        </div>
      </article>
    `).join('')
    : '<div class="empty">No products match your search.</div>';
}

function add(id) {
  cart[id] = (cart[id] || 0) + 1;
  save();
  openCart();
}

function change(id, amount) {
  cart[id] = (cart[id] || 0) + amount;

  if (cart[id] <= 0) delete cart[id];

  save();
  openCart();
}

function save() {
  localStorage.setItem('shopmart-cart', JSON.stringify(cart));
  renderCount();
}

function renderCount() {
  $('cartCount').textContent = Object.values(cart)
    .reduce((total, quantity) => total + quantity, 0);
}

function openCart() {
  let entries = Object.entries(cart).filter(([id, quantity]) => quantity > 0);
  let total = 0;

  $('cartItems').innerHTML = entries.length
    ? entries.map(([id, quantity]) => {
        const p = products.find(item => item.id === id);
        if (!p) return '';

        total += Number(p.price) * quantity;

        return `
          <div class="cart-row">
            <img src="${p.image}" alt="${p.title}">
            <div>
              <strong>${p.title}</strong>
              <div>${money(p.price)}</div>
              <div class="qty">
                <button onclick="change('${id}', -1)">−</button>
                ${quantity}
                <button onclick="change('${id}', 1)">+</button>
              </div>
            </div>
          </div>
        `;
      }).join('')
    : '<p class="fine">Your cart is empty.</p>';

  $('subtotal').textContent = money(total);
  $('drawer').classList.add('open');
}

window.add = add;
window.change = change;

document.addEventListener('DOMContentLoaded', init);
