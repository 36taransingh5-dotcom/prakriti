/* ============================================================
   PRAKRITI — catalog data + interactions
   ⚠️ REPLACE PHONE below with mom's real WhatsApp number
   (country code + number, digits only, e.g. "919876543210")
   ============================================================ */

const PHONE = "919999999999"; // ← placeholder, must be replaced

/* Each product gets a hand-drawn SVG so the site works before
   real photos exist. Swap `art` for an <img> tag when photos arrive. */

const soapSVG = (base, band, speck) => `
  <svg viewBox="0 0 160 160" aria-hidden="true">
    <rect x="22" y="48" width="116" height="72" rx="16" fill="${base}"/>
    <path d="M22 70 q14 -9 29 0 t29 0 t29 0 t29 0 v-6 a16 16 0 0 0 -16 -16 h-84 a16 16 0 0 0 -16 16 Z" fill="${band}"/>
    <circle cx="52" cy="92" r="2.6" fill="${speck}"/>
    <circle cx="76" cy="104" r="2" fill="${speck}"/>
    <circle cx="98" cy="90" r="2.6" fill="${speck}"/>
    <circle cx="116" cy="102" r="2" fill="${speck}"/>
    <circle cx="66" cy="82" r="1.8" fill="${speck}"/>
  </svg>`;

const jarSVG = (lid, body, fill) => `
  <svg viewBox="0 0 160 160" aria-hidden="true">
    <rect x="42" y="34" width="76" height="18" rx="7" fill="${lid}"/>
    <rect x="36" y="52" width="88" height="74" rx="16" fill="${body}"/>
    <rect x="46" y="66" width="68" height="50" rx="10" fill="${fill}"/>
    <ellipse cx="66" cy="80" rx="7" ry="4" fill="#ffffff55"/>
  </svg>`;

const bottleSVG = (cap, glass, oil) => `
  <svg viewBox="0 0 160 160" aria-hidden="true">
    <rect x="68" y="22" width="24" height="16" rx="4" fill="${cap}"/>
    <path d="M68 38 h24 v14 q20 10 20 34 v36 a16 16 0 0 1 -16 16 H64 a16 16 0 0 1 -16 -16 v-36 q0 -24 20 -34 Z" fill="${glass}"/>
    <path d="M52 92 h56 v30 a16 16 0 0 1 -16 16 H64 a16 16 0 0 1 -12 -5.3 Z" fill="${oil}"/>
    <rect x="62" y="86" width="36" height="26" rx="5" fill="#fffdf6" opacity=".9"/>
  </svg>`;

const hamperSVG = () => `
  <svg viewBox="0 0 160 160" aria-hidden="true">
    <path d="M34 74 h92 l-8 54 a10 10 0 0 1 -10 8 H52 a10 10 0 0 1 -10 -8 Z" fill="#B98A4B"/>
    <path d="M34 74 h92 l-2.5 16 H36.5 Z" fill="#A4763C"/>
    <rect x="30" y="66" width="100" height="12" rx="6" fill="#8A6231"/>
    <rect x="52" y="34" width="26" height="34" rx="6" fill="#E9D8B4"/>
    <rect x="84" y="28" width="18" height="40" rx="8" fill="#7FA06A"/>
    <circle cx="112" cy="52" r="14" fill="#C9A227"/>
    <path d="M74 60 c10 -14 24 -14 34 0" stroke="#1F4A2C" stroke-width="4" fill="none" stroke-linecap="round"/>
  </svg>`;

const products = [
  { name: "Oatmeal & Honey Soap", cat: "soap", detail: "Calming · for sensitive skin · 100 g", price: 180, emoji: "🍯",
    art: soapSVG("#E9D8B4", "#F6EDD8", "#B79A62") },
  { name: "Aloe Vera & Cucumber Soap", cat: "soap", detail: "Cooling & hydrating · 100 g", price: 180, emoji: "🌱",
    art: soapSVG("#BCD9B0", "#DFF0D6", "#6E9960") },
  { name: "Neem & Tulsi Soap", cat: "soap", detail: "Clarifying · acne-prone skin · 100 g", price: 190, emoji: "🌿",
    art: soapSVG("#9DBB8B", "#C9DDBA", "#5F7F4C") },
  { name: "Orange Peel Soap", cat: "soap", detail: "Brightening · vitamin C · 100 g", price: 190, emoji: "🍊", isNew: true,
    art: soapSVG("#F2B872", "#FBDCB2", "#C97F2E") },
  { name: "Rose & Sandalwood Soap", cat: "soap", detail: "Soothing · dry skin · 100 g", price: 210, emoji: "🌹",
    art: soapSVG("#E8B7B7", "#F7DBDB", "#B97777") },
  { name: "Charcoal & Mint Soap", cat: "soap", detail: "Deep cleansing · oily skin · 100 g", price: 200, emoji: "🖤",
    art: soapSVG("#5C5C5C", "#8A8A8A", "#3A3A3A") },
  { name: "Multani Mitti & Rose Face Pack", cat: "facepack", detail: "De-tan & glow · 60 g", price: 250, emoji: "✨",
    art: jarSVG("#8A6231", "#F1E4CC", "#D8A8A8") },
  { name: "Oatmeal & Honey Face Pack", cat: "facepack", detail: "Gentle exfoliation · 60 g", price: 250, emoji: "🥣",
    art: jarSVG("#1F4A2C", "#F1E4CC", "#E4C98F") },
  { name: "Coffee & Walnut Body Scrub", cat: "scrub", detail: "Buff & polish · 100 g", price: 300, emoji: "☕", isNew: true,
    art: jarSVG("#3E2A1E", "#EADFC8", "#6B4A33") },
  { name: "Herbal Hair Oil", cat: "hair", detail: "Amla, bhringraj & hibiscus · 100 ml", price: 350, emoji: "💆‍♀️",
    art: bottleSVG("#1F4A2C", "#F5E9C8", "#C9A227") },
  { name: "Prakriti Gift Hamper", cat: "hamper", detail: "Any 4 products, gift-wrapped", price: 850, emoji: "🎁",
    art: hamperSVG() },
];

/* ---------- render catalog ---------- */
const grid = document.getElementById("productGrid");

grid.innerHTML = products.map((p, i) => `
  <article class="card" data-cat="${p.cat}" data-index="${i}" tabindex="0"
           aria-label="${p.name}, ₹${p.price}. Order on WhatsApp">
    ${p.isNew ? '<span class="badge-new">New</span>' : ""}
    <div class="card-art">${p.art}</div>
    <span class="card-emoji" aria-hidden="true">${p.emoji}</span>
    <div class="card-meta">
      <h3 class="card-name">${p.name}</h3>
      <p class="card-detail">${p.detail}</p>
      <p class="card-price">₹${p.price}</p>
    </div>
    <button class="card-cta" aria-label="Order ${p.name} on WhatsApp">🛍</button>
  </article>
`).join("") + `
  <a class="card card--ask" href="https://wa.me/${PHONE}?text=${encodeURIComponent("Hi Prakriti! I need help picking a product.")}"
     target="_blank" rel="noopener">
    <span class="ask-emoji">💬</span>
    <span class="ask-title">Can't decide?</span>
    <span class="ask-sub">Tell us your skin type and we'll suggest the right products.</span>
  </a>`;

const orderOnWhatsApp = (product) => {
  const msg = encodeURIComponent(`Hi Prakriti! I'd like to order: ${product.name} (₹${product.price}). Is it available?`);
  window.open(`https://wa.me/${PHONE}?text=${msg}`, "_blank", "noopener");
};

grid.addEventListener("click", (e) => {
  const card = e.target.closest(".card[data-index]");
  if (card) orderOnWhatsApp(products[card.dataset.index]);
});

grid.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const card = e.target.closest(".card[data-index]");
  if (card) orderOnWhatsApp(products[card.dataset.index]);
});

/* ---------- category filters ---------- */
document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter.is-active")?.classList.remove("is-active");
    btn.classList.add("is-active");
    const f = btn.dataset.filter;
    grid.querySelectorAll(".card[data-index]").forEach((card) => {
      card.classList.toggle("is-hidden", f !== "all" && card.dataset.cat !== f);
    });
  });
});

/* ---------- contact form → WhatsApp ---------- */
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const lines = [
    `Hi Prakriti! I'm ${data.get("name")}.`,
    data.get("message") && `Message: ${data.get("message")}`,
    data.get("phone") && `Phone: ${data.get("phone")}`,
    data.get("email") && `Email: ${data.get("email")}`,
  ].filter(Boolean).join("\n");
  window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(lines)}`, "_blank", "noopener");
  document.getElementById("formNote").textContent = "Opening WhatsApp…";
});

document.getElementById("waFooterLink").href = `https://wa.me/${PHONE}`;
