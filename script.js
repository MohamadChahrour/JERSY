// --- CONFIG ---
const CURRENCY = "USD"; // Change to your currency code if needed (PayPal supported currencies)
const SHIPPING_FLAT = 0.00; // Set a flat shipping fee, e.g., 5.00

// Products (edit this easily)
const PRODUCTS = [
  { id: "HOM001", name: "Home Jersey 24/25", price: 49.99, image: "assets/home.png", sku: "HOME-2425" },
  { id: "AWY001", name: "Away Jersey 24/25", price: 49.99, image: "assets/away.png", sku: "AWAY-2425" },
  { id: "THD001", name: "Third Jersey 24/25", price: 54.99, image: "assets/third.png", sku: "THIRD-2425" }
];

// --- STATE ---
const cart = JSON.parse(localStorage.getItem("cart") || "[]");

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

const productGrid = $("#productGrid");
const cartDrawer = $("#cartDrawer");
const overlay = $("#overlay");
const openCartBtn = $("#openCartBtn");
const closeCartBtn = $("#closeCartBtn");
const cartItemsEl = $("#cartItems");
const subtotalEl = $("#subtotal");
const shippingEl = $("#shipping");
const totalEl = $("#total");
const cartCountEl = $("#cartCount");
const checkoutBtn = $("#checkoutBtn");
const checkoutModal = $("#checkoutModal");
const closeCheckoutBtn = $("#closeCheckoutBtn");
const yearEl = $("#year");

yearEl.textContent = new Date().getFullYear();

// Render products
function renderProducts(){
  productGrid.innerHTML = "";
  PRODUCTS.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}"/>
      <div class="card-body">
        <h4 class="card-title">${p.name}</h4>
        <div class="sku">SKU: ${p.sku}</div>
        <div class="price">${formatCurrency(p.price)}</div>
        <div class="card-actions">
          <div class="qty" data-id="${p.id}">
            <button class="dec">-</button>
            <span class="val">1</span>
            <button class="inc">+</button>
          </div>
          <div class="add">
            <button class="add-btn" data-id="${p.id}">Add to cart</button>
          </div>
        </div>
      </div>
    `;
    productGrid.appendChild(card);
  });

  // Quantity controls
  $$(".qty").forEach(el => {
    const valEl = el.querySelector(".val");
    el.querySelector(".inc").addEventListener("click", ()=>{
      valEl.textContent = String(Number(valEl.textContent) + 1);
    });
    el.querySelector(".dec").addEventListener("click", ()=>{
      const v = Math.max(1, Number(valEl.textContent) - 1);
      valEl.textContent = String(v);
    });
  });

  // Add to cart
  $$(".add-btn").forEach(btn => {
    btn.addEventListener("click", ()=>{
      const id = btn.getAttribute("data-id");
      const qtyEl = btn.closest(".card").querySelector(".qty .val");
      const qty = Number(qtyEl.textContent);
      addToCart(id, qty);
      openCart();
    });
  });
}

// Cart operations
function addToCart(id, qty=1){
  const product = PRODUCTS.find(p => p.id === id);
  if(!product) return;
  const existing = cart.find(item => item.id === id);
  if(existing){
    existing.qty += qty;
  } else {
    cart.push({ id, name: product.name, price: product.price, image: product.image, sku: product.sku, qty });
  }
  persistCart();
  renderCart();
}

function removeFromCart(id){
  const idx = cart.findIndex(i => i.id === id);
  if(idx > -1) cart.splice(idx, 1);
  persistCart();
  renderCart();
}

function setQty(id, qty){
  const item = cart.find(i => i.id === id);
  if(!item) return;
  item.qty = Math.max(1, qty);
  persistCart();
  renderCart();
}

function persistCart(){ localStorage.setItem("cart", JSON.stringify(cart)); }

function cartTotals(){
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = cart.length ? SHIPPING_FLAT : 0;
  const total = subtotal + shipping;
  return {subtotal, shipping, total};
}

function renderCart(){
  cartItemsEl.innerHTML = "";
  cart.forEach(i => {
    const el = document.createElement("div");
    el.className = "cart-item";
    el.innerHTML = `
      <img src="${i.image}" alt="${i.name}"/>
      <div>
        <p class="name">${i.name}</p>
        <p class="meta">SKU: ${i.sku} • ${formatCurrency(i.price)}</p>
        <div class="controls">
          <button class="qdec" aria-label="Decrease">-</button>
          <span class="qval">${i.qty}</span>
          <button class="qinc" aria-label="Increase">+</button>
          <button class="remove">Remove</button>
        </div>
      </div>
      <div><strong>${formatCurrency(i.price * i.qty)}</strong></div>
    `;
    // events
    el.querySelector(".qdec").addEventListener("click", ()=> setQty(i.id, i.qty - 1));
    el.querySelector(".qinc").addEventListener("click", ()=> setQty(i.id, i.qty + 1));
    el.querySelector(".remove").addEventListener("click", ()=> removeFromCart(i.id));
    cartItemsEl.appendChild(el);
  });

  const {subtotal, shipping, total} = cartTotals();
  subtotalEl.textContent = formatCurrency(subtotal);
  shippingEl.textContent = formatCurrency(shipping);
  totalEl.textContent = formatCurrency(total);
  cartCountEl.textContent = String(cart.reduce((c, i)=>c+i.qty, 0));
}

function formatCurrency(v){
  return new Intl.NumberFormat(undefined, { style: "currency", currency: CURRENCY }).format(v);
}

// Drawer & modal controls
function openCart(){ document.body.classList.add("open"); cartDrawer.setAttribute("aria-hidden","false"); overlay.setAttribute("aria-hidden","false"); }
function closeCart(){ document.body.classList.remove("open"); cartDrawer.setAttribute("aria-hidden","true"); overlay.setAttribute("aria-hidden","true"); }
function openCheckout(){ document.body.classList.add("show"); checkoutModal.setAttribute("aria-hidden","false"); renderPayPalButtons(); }
function closeCheckout(){ document.body.classList.remove("show"); checkoutModal.setAttribute("aria-hidden","true"); $("#paymentStatus").textContent = ""; $("#paypal-button-container").innerHTML=""; }

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
overlay.addEventListener("click", ()=>{ closeCart(); closeCheckout(); });
checkoutBtn.addEventListener("click", ()=>{
  if(!cart.length){ alert("Your cart is empty."); return; }
  openCheckout();
});
closeCheckoutBtn.addEventListener("click", closeCheckout);

// PayPal buttons (render with current cart state)
function renderPayPalButtons(){
  const container = document.getElementById("paypal-button-container");
  container.innerHTML = "";
  // Ensure SDK currency matches CURRENCY
  const sdk = document.getElementById("paypal-sdk");
  if(sdk && !sdk.src.includes(`currency=${CURRENCY}`)){
    // reload SDK with correct currency
    sdk.src = `https://www.paypal.com/sdk/js?client-id=sb&currency=${CURRENCY}`;
    sdk.onload = _renderButtons;
  } else {
    _renderButtons();
  }

  function _renderButtons(){
    if(!window.paypal){ setTimeout(_renderButtons, 200); return; }
    const { subtotal, shipping, total } = cartTotals();
    const items = cart.map(i => ({
      name: i.name,
      unit_amount: { currency_code: CURRENCY, value: i.price.toFixed(2) },
      quantity: String(i.qty),
      sku: i.sku
    }));

    window.paypal.Buttons({
      style: { layout: 'vertical' },
      createOrder: function(data, actions){
        return actions.order.create({
          purchase_units: [{
            amount: {
              currency_code: CURRENCY,
              value: total.toFixed(2),
              breakdown: {
                item_total: { currency_code: CURRENCY, value: subtotal.toFixed(2) },
                shipping: { currency_code: CURRENCY, value: shipping.toFixed(2) }
              }
            },
            items
          }],
          application_context: { shipping_preference: "NO_SHIPPING" } // change to "GET_FROM_FILE" if you want shipping address
        });
      },
      onApprove: function(data, actions){
        return actions.order.capture().then(function(details){
          document.getElementById("paymentStatus").textContent = `Payment successful. Thank you, ${details.payer.name.given_name}!`;
          // Clear cart
          cart.splice(0, cart.length);
          persistCart();
          renderCart();
        });
      },
      onError: function(err){
        document.getElementById("paymentStatus").textContent = "Payment error: " + err;
      }
    }).render("#paypal-button-container");
  }
}

// Init
renderProducts();
renderCart();
