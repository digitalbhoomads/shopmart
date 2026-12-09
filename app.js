
const money = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
let products=[], cart=JSON.parse(localStorage.getItem('shopmart-cart')||'{}'), category='all', query='', sort='featured';
const $=id=>document.getElementById(id);
async function init(){
  try { const res=await fetch('products.json'); if(!res.ok) throw new Error('Could not load products'); products=await res.json(); renderProducts(); }
  catch(e){ $('productGrid').innerHTML='<div class="empty">Could not load products. Run this folder using a local web server (not file://).</div>'; }
  renderCount();
  $('search').addEventListener('input',e=>{query=e.target.value.toLowerCase();renderProducts()});
  $('sort').addEventListener('change',e=>{sort=e.target.value;renderProducts()});
  document.querySelectorAll('[data-cat]').forEach(b=>b.addEventListener('click',()=>{category=b.dataset.cat;document.querySelectorAll('[data-cat]').forEach(x=>x.classList.toggle('active',x===b));renderProducts()}));
  $('cartBtn').onclick=openCart; $('closeCart').onclick=()=>$('drawer').classList.remove('open');
  $('checkoutBtn').onclick=()=>alert('Phase 1 demo only. Phase 4 will connect Razorpay Test Mode and Cash on Delivery.');
}
function renderProducts(){
  let list=products.filter(p=>(category==='all'||p.category===category)&&(p.title.toLowerCase().includes(query)||p.description.toLowerCase().includes(query)));
  if(sort==='low')list.sort((a,b)=>a.price-b.price); if(sort==='high')list.sort((a,b)=>b.price-a.price); if(sort==='name')list.sort((a,b)=>a.title.localeCompare(b.title));
  $('productGrid').innerHTML=list.length?list.map(p=>`<article class="card"><img src="${p.image}?auto=format&fit=crop&w=700&q=80" alt="${p.title}" loading="lazy"><div class="card-body"><span class="tag">${p.category}</span><h3>${p.title}</h3><div class="price">${money(p.price)}</div><div class="card-foot"><span class="stock">In stock · Demo</span><button class="add" onclick="add('${p.id}')">Add to cart</button></div></div></article>`).join(''):'<div class="empty">No products match your search.</div>';
}
function add(id){cart[id]=(cart[id]||0)+1;save();openCart()}
function change(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];save();openCart()}
function save(){localStorage.setItem('shopmart-cart',JSON.stringify(cart));renderCount()}
function renderCount(){$('cartCount').textContent=Object.values(cart).reduce((a,b)=>a+b,0)}
function openCart(){
  let entries=Object.entries(cart).filter(([id,q])=>q>0),total=0;
  $('cartItems').innerHTML=entries.length?entries.map(([id,q])=>{let p=products.find(x=>x.id===id);if(!p)return '';total+=p.price*q;return `<div class="cart-row"><img src="${p.image}" alt=""><div><strong>${p.title}</strong><div>${money(p.price)}</div><div class="qty"><button onclick="change('${id}',-1)">−</button>${q}<button onclick="change('${id}',1)">+</button></div></div></div>`}).join(''):'<p class="fine">Your cart is empty.</p>';
  $('subtotal').textContent=money(total);$('drawer').classList.add('open');
}
window.add=add;window.change=change;document.addEventListener('DOMContentLoaded',init);
