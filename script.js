/* =========================================================================
   GOLDEN PIZZA CAFE — SITE LOGIC
   ========================================================================= */

document.getElementById("year").textContent = new Date().getFullYear();

/* ---------------- state ---------------- */
let activeCategory = "all";
let searchTerm = "";
let cart = {}; // key: cartKey -> {id,name,img,size,unitPrice,qty}
const selectedSize = {}; // itemId -> chosen size key (for size-based items)

/* ---------------- helpers ---------------- */
function rupee(n){ return "₹" + Math.round(n).toLocaleString("en-IN"); }
function itemBasePrice(item){
  if(item.price !== undefined) return item.price;
  const sizeKeys = Object.keys(item.sizes);
  const chosen = selectedSize[item.id] || sizeKeys[0];
  return item.sizes[chosen];
}
function itemSizeLabel(item){
  if(item.price !== undefined) return null;
  const sizeKeys = Object.keys(item.sizes);
  return selectedSize[item.id] || sizeKeys[0];
}
function cartKey(itemId, size){ return size ? itemId + "::" + size : itemId; }

/* Attach an error handler so any missing photo becomes a clean branded
   placeholder instead of a broken image icon. Drop a real photo at the
   same path (see assets/food/README.md) and it swaps in automatically. */
function imgWithFallback(src, alt, categoryIcon){
  return `<img src="${src}" alt="${alt}" loading="lazy"
    onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'img-fallback',innerHTML:'<i class=\\'fa-solid ${categoryIcon}\\'></i><span>${alt}</span>'}))">`;
}

/* ---------------- category filters ---------------- */
function renderFilters(){
  const wrap = document.getElementById("cat-filters");
  const cats = ["all", ...new Set(MENU_DATA.map(i => i.category))];
  wrap.innerHTML = cats.map(c => {
    const meta = CATEGORY_META[c] || { label: c, icon: "fa-utensils" };
    return `<button class="cat-pill ${c === activeCategory ? "active" : ""}" data-cat="${c}">
      <i class="fa-solid ${meta.icon}"></i> ${meta.label}
    </button>`;
  }).join("");
  wrap.querySelectorAll(".cat-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderFilters();
      renderMenu();
    });
  });
}

/* ---------------- menu cards ---------------- */
function renderMenu(){
  const grid = document.getElementById("menu-grid");
  const term = searchTerm.trim().toLowerCase();
  const items = MENU_DATA.filter(i => {
    const matchCat = activeCategory === "all" || i.category === activeCategory;
    const matchTerm = !term || i.name.toLowerCase().includes(term) || i.desc.toLowerCase().includes(term);
    return matchCat && matchTerm;
  });

  document.getElementById("menu-count").textContent =
    items.length ? `Showing ${items.length} item${items.length > 1 ? "s" : ""}` : "";

  if(!items.length){
    grid.innerHTML = `<div class="no-results" style="grid-column:1/-1;">
      <i class="fa-solid fa-magnifying-glass" style="font-size:2rem;color:var(--line);margin-bottom:10px;"></i>
      <p>No dishes match "${searchTerm}". Try a different search or category.</p>
    </div>`;
    return;
  }

  const catIcon = c => (CATEGORY_META[c] || {}).icon || "fa-utensils";

  grid.innerHTML = items.map(item => {
    const hasSizes = !!item.sizes;
    const sizeKeys = hasSizes ? Object.keys(item.sizes) : [];
    const chosenSize = hasSizes ? (selectedSize[item.id] || sizeKeys[0]) : null;
    const price = itemBasePrice(item);
    const key = cartKey(item.id, chosenSize);
    const qty = cart[key] ? cart[key].qty : 0;

    return `
    <div class="food-card" data-id="${item.id}">
      <div class="food-media">
        ${item.tag ? `<span class="tag">${item.tag}</span>` : ""}
        ${imgWithFallback(item.img, item.name, catIcon(item.category))}
      </div>
      <div class="food-body">
        <h4>${item.name}</h4>
        <p class="desc">${item.desc}</p>
        ${hasSizes ? `<div class="size-row" data-role="sizes">
          ${sizeKeys.map(s => `<button class="size-pill ${s === chosenSize ? "active" : ""}" data-size="${s}">${s} · ₹${item.sizes[s]}</button>`).join("")}
        </div>` : ""}
        <div class="food-foot">
          <span class="price-tag" data-role="price">${rupee(price)}</span>
          <div class="qty-stepper" data-role="qty">
            <button data-act="minus">−</button>
            <span data-role="qty-val">${qty || 1}</span>
            <button data-act="plus">+</button>
          </div>
        </div>
        <button class="add-btn" data-role="add"><i class="fa-solid fa-bag-shopping"></i> ${qty ? "Update cart" : "Add to cart"}</button>
      </div>
    </div>`;
  }).join("");

  grid.querySelectorAll(".food-card").forEach(card => {
    const id = card.dataset.id;
    const item = MENU_DATA.find(i => i.id === id);
    let localQty = cart[cartKey(id, selectedSize[id] || (item.sizes ? Object.keys(item.sizes)[0] : null))]
      ? cart[cartKey(id, selectedSize[id] || (item.sizes ? Object.keys(item.sizes)[0] : null))].qty
      : 1;

    const qtyValEl = card.querySelector('[data-role="qty-val"]');
    const priceEl = card.querySelector('[data-role="price"]');

    card.querySelectorAll(".size-pill").forEach(pill => {
      pill.addEventListener("click", () => {
        selectedSize[id] = pill.dataset.size;
        renderMenu();
      });
    });

    card.querySelector('[data-act="minus"]').addEventListener("click", () => {
      localQty = Math.max(1, localQty - 1);
      qtyValEl.textContent = localQty;
    });
    card.querySelector('[data-act="plus"]').addEventListener("click", () => {
      localQty = Math.min(20, localQty + 1);
      qtyValEl.textContent = localQty;
    });

    card.querySelector('[data-role="add"]').addEventListener("click", (e) => {
      const size = item.sizes ? (selectedSize[id] || Object.keys(item.sizes)[0]) : null;
      const key = cartKey(id, size);
      const unitPrice = item.sizes ? item.sizes[size] : item.price;
      cart[key] = {
        id: item.id, name: item.name, img: item.img, size,
        unitPrice, qty: localQty, category: item.category
      };
      saveCartAndRefresh();
      const btn = e.currentTarget;
      btn.classList.add("added");
      btn.innerHTML = `<i class="fa-solid fa-check"></i> Added`;
      setTimeout(() => { btn.classList.remove("added"); btn.innerHTML = `<i class="fa-solid fa-bag-shopping"></i> Update cart`; }, 1200);
    });
  });
}

/* ---------------- cart drawer ---------------- */
function cartCount(){ return Object.values(cart).reduce((s, c) => s + c.qty, 0); }
function cartSubtotal(){ return Object.values(cart).reduce((s, c) => s + c.qty * c.unitPrice, 0); }

function renderCart(){
  const wrap = document.getElementById("cart-items");
  const entries = Object.entries(cart);
  const catIcon = c => (CATEGORY_META[c] || {}).icon || "fa-utensils";

  if(!entries.length){
    wrap.innerHTML = `<div class="cart-empty"><i class="fa-solid fa-bag-shopping"></i><p>Your cart is empty.<br>Add something delicious from the menu.</p></div>`;
  } else {
    wrap.innerHTML = entries.map(([key, c]) => `
      <div class="cart-row" data-key="${key}">
        <div class="thumb">${imgWithFallback(c.img, c.name, catIcon(c.category))}</div>
        <div class="info">
          <span class="name">${c.name}${c.size ? ` (${c.size})` : ""}</span>
          <span class="meta">${rupee(c.unitPrice)} × 
            <button class="qty-mini" data-act="minus" style="border:none;background:var(--beige);border-radius:50%;width:20px;height:20px;">−</button>
            <b style="margin:0 4px;">${c.qty}</b>
            <button class="qty-mini" data-act="plus" style="border:none;background:var(--beige);border-radius:50%;width:20px;height:20px;">+</button>
          </span>
        </div>
        <div class="right">
          <span class="item-total">${rupee(c.qty * c.unitPrice)}</span>
          <button class="remove-btn" data-act="remove">Remove</button>
        </div>
      </div>`).join("");

    wrap.querySelectorAll(".cart-row").forEach(row => {
      const key = row.dataset.key;
      row.querySelector('[data-act="minus"]').addEventListener("click", () => {
        cart[key].qty = Math.max(1, cart[key].qty - 1);
        saveCartAndRefresh();
      });
      row.querySelector('[data-act="plus"]').addEventListener("click", () => {
        cart[key].qty = Math.min(20, cart[key].qty + 1);
        saveCartAndRefresh();
      });
      row.querySelector('[data-act="remove"]').addEventListener("click", () => {
        delete cart[key];
        saveCartAndRefresh();
      });
    });
  }

  const subtotal = cartSubtotal();
  document.getElementById("cart-subtotal").textContent = rupee(subtotal);
  document.getElementById("cart-total").textContent = rupee(subtotal + (deliveryCharge || 0));

  const count = cartCount();
  const countEl = document.getElementById("cart-count");
  countEl.textContent = count;
  countEl.style.display = count ? "flex" : "none";

  const bar = document.getElementById("sticky-cart-bar");
  if(count){
    bar.classList.add("show");
    document.getElementById("sticky-cart-info").innerHTML = `<b>${count}</b> item${count>1?"s":""} &nbsp;|&nbsp; ${rupee(subtotal)}`;
  } else {
    bar.classList.remove("show");
  }

  updateCheckoutSummary();
}

function saveCartAndRefresh(){
  renderCart();
  renderMenu();
}

/* ---------------- drawer + modal open/close ---------------- */
const overlay = document.getElementById("overlay");
const cartDrawer = document.getElementById("cart-drawer");
function openCart(){ cartDrawer.classList.add("open"); overlay.classList.add("show"); }
function closeCart(){ cartDrawer.classList.remove("open"); overlay.classList.remove("show"); }
document.getElementById("cart-btn").addEventListener("click", openCart);
document.getElementById("sticky-cart-btn").addEventListener("click", openCart);
document.getElementById("close-cart").addEventListener("click", closeCart);
overlay.addEventListener("click", () => { closeCart(); closeCheckout(); });

const checkoutModal = document.getElementById("checkout-modal");
function openCheckout(){
  if(!cartCount()) return;
  closeCart();
  checkoutModal.classList.add("open");
  overlay.classList.add("show");
  updateCheckoutSummary();
}
function closeCheckout(){ checkoutModal.classList.remove("open"); overlay.classList.remove("show"); }
document.getElementById("checkout-btn").addEventListener("click", openCheckout);
document.getElementById("close-checkout").addEventListener("click", closeCheckout);

/* ---------------- mobile nav ---------------- */
const navLinks = document.getElementById("nav-links");
document.getElementById("menu-toggle").addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

/* ---------------- search ---------------- */
document.getElementById("search-input").addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderMenu();
});

/* footer quick category links */
document.querySelectorAll('[data-cat]').forEach(a => {
  a.addEventListener("click", (e) => {
    e.preventDefault();
    activeCategory = a.dataset.cat;
    renderFilters();
    renderMenu();
    document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
  });
});

/* ---------------- combo cards + contact list (from config.js) ---------------- */
function renderCombos(){
  document.getElementById("offer-title").textContent = RESTAURANT.offer.title;
  document.getElementById("offer-sub").textContent = RESTAURANT.offer.subtitle;
  document.getElementById("combo-grid").innerHTML = RESTAURANT.combos.map(c => `
    <div class="combo-card">
      <div class="price"><span>₹</span>${c.price}</div>
      <p>${c.items}</p>
    </div>`).join("");
}
function renderContact(){
  document.getElementById("contact-list").innerHTML = `
    <li><span class="ic"><i class="fa-solid fa-location-dot"></i></span><span class="txt"><strong>Address</strong>${RESTAURANT.addressLines.map(l => `<span>${l}</span>`).join("<br>")}</span></li>
    <li><span class="ic"><i class="fa-solid fa-phone"></i></span><span class="txt"><strong>Phone / WhatsApp</strong><a href="tel:${RESTAURANT.phone}">${RESTAURANT.phone}</a></span></li>
    <li><span class="ic"><i class="fa-solid fa-envelope"></i></span><span class="txt"><strong>Email</strong><a href="mailto:${RESTAURANT.email}">${RESTAURANT.email}</a></span></li>
    <li><span class="ic"><i class="fa-solid fa-clock"></i></span><span class="txt"><strong>Hours</strong><span>${RESTAURANT.hours}</span></span></li>`;
}

/* ---------------- lightbox ---------------- */
const lightbox = document.getElementById("lightbox");
document.querySelectorAll("#gallery-grid img").forEach(img => {
  img.addEventListener("click", () => {
    lightbox.querySelector("img").src = img.src;
    lightbox.classList.add("open");
  });
});
lightbox.querySelector(".close-lb").addEventListener("click", () => lightbox.classList.remove("open"));
lightbox.addEventListener("click", (e) => { if(e.target === lightbox) lightbox.classList.remove("open"); });

/* ========================================================================
   DELIVERY DISTANCE + CHARGE
   ======================================================================== */
let deliveryDistanceKm = null;
let deliveryCharge = 0;

function haversineKm(lat1, lon1, lat2, lon2){
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) * Math.sin(dLon/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

function computeDeliveryCharge(km){
  const { freeUpToKm, perKmChargeAfter } = RESTAURANT.delivery;
  if(km <= freeUpToKm) return 0;
  const extraKm = Math.ceil(km - freeUpToKm);
  return extraKm * perKmChargeAfter;
}

document.getElementById("geo-btn").addEventListener("click", () => {
  const statusEl = document.getElementById("geo-status");
  if(!navigator.geolocation){
    statusEl.textContent = "Location isn't supported on this browser — delivery charge will be confirmed on WhatsApp.";
    return;
  }
  statusEl.textContent = "Requesting location access…";
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      const km = haversineKm(RESTAURANT.location.lat, RESTAURANT.location.lng, latitude, longitude);
      deliveryDistanceKm = km;
      deliveryCharge = computeDeliveryCharge(km);
      statusEl.textContent = "Location captured — delivery charge calculated below.";
      document.getElementById("geo-distance").textContent = km.toFixed(1) + " KM";
      document.getElementById("geo-charge").textContent = deliveryCharge === 0 ? "FREE" : rupee(deliveryCharge);
      document.getElementById("geo-result").classList.add("show");
      updateCheckoutSummary();
    },
    (err) => {
      statusEl.textContent = "Couldn't get your location. You can still place the order — we'll confirm delivery charge on WhatsApp.";
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
});

/* ---------------- payment method toggle ---------------- */
const payUpi = document.getElementById("pay-upi");
const payCod = document.getElementById("pay-cod");
const upiBox = document.getElementById("upi-box");
const codBox = document.getElementById("cod-box");
let paymentMethod = "upi";

function setPayment(method){
  paymentMethod = method;
  payUpi.classList.toggle("active", method === "upi");
  payCod.classList.toggle("active", method === "cod");
  upiBox.classList.toggle("show", method === "upi");
  codBox.classList.toggle("show", method === "cod");
}
payUpi.addEventListener("click", () => setPayment("upi"));
payCod.addEventListener("click", () => setPayment("cod"));

document.getElementById("copy-upi").addEventListener("click", () => {
  navigator.clipboard.writeText(RESTAURANT.upiId).then(() => {
    const btn = document.getElementById("copy-upi");
    const old = btn.innerHTML;
    btn.innerHTML = `<i class="fa-solid fa-check"></i> Copied`;
    setTimeout(() => btn.innerHTML = old, 1200);
  });
});

/* ---------------- checkout summary + QR ---------------- */
function updateCheckoutSummary(){
  const subtotal = cartSubtotal();
  const total = subtotal + (deliveryCharge || 0);
  document.getElementById("ck-subtotal").textContent = rupee(subtotal);
  document.getElementById("ck-delivery").textContent = deliveryCharge ? rupee(deliveryCharge) : (deliveryDistanceKm !== null ? "FREE" : "—");
  document.getElementById("ck-total").textContent = rupee(total);
  document.getElementById("upi-total").textContent = rupee(total);
  document.getElementById("upi-id-text").textContent = RESTAURANT.upiId;
  renderQr(total);
}

let qrRendered = false;
function renderQr(total){
  const holder = document.getElementById("qr-holder");
  if(typeof QRCode === "undefined"){
    holder.innerHTML = `<i class="fa-solid fa-qrcode" style="font-size:2rem;color:var(--orange-dark);"></i>`;
    return;
  }
  const upiUri = `upi://pay?pa=${encodeURIComponent(RESTAURANT.upiId)}&pn=${encodeURIComponent(RESTAURANT.name)}&am=${Math.max(1,Math.round(total))}&cu=INR`;
  holder.innerHTML = "";
  new QRCode(holder, { text: upiUri, width: 120, height: 120, colorDark: "#222222", colorLight: "#ffffff" });
}

/* ---------------- form validation ---------------- */
function validateField(id, isValid){
  const field = document.getElementById(id).closest(".form-field");
  field.classList.toggle("error", !isValid);
  return isValid;
}
function validateCheckoutForm(){
  const name = document.getElementById("cust-name").value.trim();
  const mobile = document.getElementById("cust-mobile").value.trim();
  const pin = document.getElementById("cust-pin").value.trim();
  const address = document.getElementById("cust-address").value.trim();

  const validName = validateField("cust-name", name.length >= 2);
  const validMobile = validateField("cust-mobile", /^[6-9]\d{9}$/.test(mobile));
  const validPin = validateField("cust-pin", /^\d{6}$/.test(pin));
  const validAddress = validateField("cust-address", address.length >= 5);

  return validName && validMobile && validPin && validAddress;
}

/* ---------------- place order → WhatsApp ---------------- */
document.getElementById("place-order-btn").addEventListener("click", () => {
  if(!cartCount()){ return; }
  if(!validateCheckoutForm()) return;

  const name = document.getElementById("cust-name").value.trim();
  const mobile = document.getElementById("cust-mobile").value.trim();
  const pin = document.getElementById("cust-pin").value.trim();
  const address = document.getElementById("cust-address").value.trim();
  const landmark = document.getElementById("cust-landmark").value.trim();

  const subtotal = cartSubtotal();
  const total = subtotal + (deliveryCharge || 0);

  const lines = [];
  lines.push("GOLDEN PIZZA CAFE ORDER");
  lines.push("");
  lines.push(`Customer Name: ${name}`);
  lines.push(`Mobile: ${mobile}`);
  lines.push(`PIN Code: ${pin}`);
  lines.push(`Address: ${address}`);
  if(landmark) lines.push(`Landmark: ${landmark}`);
  lines.push("");
  lines.push(`Delivery Distance: ${deliveryDistanceKm !== null ? deliveryDistanceKm.toFixed(1) + " KM" : "Not shared — please confirm"}`);
  lines.push(`Delivery Charge: ${deliveryCharge ? rupee(deliveryCharge) : (deliveryDistanceKm !== null ? "FREE" : "To be confirmed")}`);
  lines.push("");
  lines.push("ORDER ITEMS:");
  Object.values(cart).forEach(c => {
    lines.push(`- ${c.name}${c.size ? ` (${c.size})` : ""} x${c.qty} — ${rupee(c.unitPrice)} each = ${rupee(c.unitPrice * c.qty)}`);
  });
  lines.push("");
  lines.push(`Food Subtotal: ${rupee(subtotal)}`);
  lines.push(`Delivery Charge: ${deliveryCharge ? rupee(deliveryCharge) : (deliveryDistanceKm !== null ? "FREE" : "TBC")}`);
  lines.push(`Grand Total: ${rupee(total)}`);
  lines.push("");
  lines.push(`Payment Method: ${paymentMethod === "upi" ? "UPI / QR" : "Cash on Delivery"}`);

  const message = encodeURIComponent(lines.join("\n"));
  window.open(`https://wa.me/${RESTAURANT.whatsapp}?text=${message}`, "_blank");
});

/* ---------------- init ---------------- */
renderFilters();
renderMenu();
renderCart();
renderCombos();
renderContact();
setPayment("upi");
