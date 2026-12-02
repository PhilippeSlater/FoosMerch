function formatPrice(price, note) {
  if (price == null) return "Prix sur demande / Price on request";
  return price.toFixed(2) + " $" + (note ? " " + note : "");
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Vignette de la carte : la première image ; s'il n'y a qu'une vidéo, on
// affiche sa première image (#t=0.1) sans la faire jouer.
function cardThumbHtml(p) {
  const img = p.photos.find((src) => !isVideo(src));
  if (img) return `<img src="${img}" alt="${escapeHtml(p.name)}" loading="lazy">`;
  return `<video src="${p.photos[0]}#t=0.1" muted playsinline preload="metadata"></video>`;
}

// Pastilles de couleur (champ "Couleurs:" de info.txt). Les noms connus ont
// leur vraie couleur ; "Mixte" a un dégradé ; les autres, une pastille grise.
const COLOR_SWATCHES = {
  vert: "#2e9e44", jaune: "#f5c400", bleu: "#1d4fd1", rouge: "#d62828",
  noir: "#111111", blanc: "#ffffff", orange: "#f57c00", rose: "#ec5ca8",
  mauve: "#8e44ad", violet: "#8e44ad", gris: "#8a8f98", argent: "#c0c4cc",
  or: "#d4a017", brun: "#7b4a2a", turquoise: "#1abc9c",
  mixte: "conic-gradient(#2e9e44 0 25%, #f5c400 0 50%, #1d4fd1 0 75%, #d62828 0)",
};

function colorList(p) {
  return (p.colors || "").split(",").map((c) => c.trim()).filter(Boolean);
}

function colorsHtml(p) {
  const colors = colorList(p);
  if (!colors.length) return "";
  return `<div class="colors">${colors.map((c) => {
    const key = c.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    const bg = COLOR_SWATCHES[key] || "#d3deef";
    return `<span class="color-chip"><span class="swatch" style="background:${bg}"></span>${escapeHtml(c)}</span>`;
  }).join("")}</div>`;
}

function productCardHtml(p) {
  return `
    <div class="product-card">
      ${cardThumbHtml(p)}
      <div class="info">
        <h3>${escapeHtml(p.name)}</h3>
        ${p.creator ? `<div class="creator">Par ${escapeHtml(p.creator)}</div>` : ""}
        <div class="price">${formatPrice(p.price, p.priceNote)}</div>
        ${p.promo ? `<div class="promo">🔥 ${escapeHtml(p.promo)}</div>` : ""}
        ${colorsHtml(p)}
        ${p.placeholder
          ? `<button class="view-photos" data-id="${p.id}">Voir les détails</button>`
          : `<button class="view-photos" data-id="${p.id}">Voir les photos</button>`}
      </div>
    </div>
  `;
}

// Les catégories viennent des dossiers de templates/ (voir CATEGORIES dans
// js/products-data.js) : une catégorie sans produit n'a pas d'onglet.
function renderSections() {
  const tabsEl = document.getElementById("tabs");
  const sectionsEl = document.getElementById("sections");
  const categories = CATEGORIES.filter((c) => PRODUCTS.some((p) => p.category === c.id));

  if (categories.length === 0) {
    tabsEl.hidden = true;
    sectionsEl.innerHTML = `<p class="empty-msg">Nouveaux produits bientôt ! / New products coming soon!</p>`;
    return;
  }

  tabsEl.innerHTML = categories.map((c, i) =>
    `<button class="tab-btn${i === 0 ? " active" : ""}" data-category="${c.id}">${escapeHtml(c.label)}</button>`
  ).join("");

  sectionsEl.innerHTML = categories.map((c, i) => `
    <section id="section-${c.id}" class="product-section${i === 0 ? " active" : ""}">
      ${PRODUCTS.filter((p) => p.category === c.id).map(productCardHtml).join("")}
    </section>
  `).join("");

  // Avec une seule catégorie, les onglets ne servent à rien.
  tabsEl.hidden = categories.length < 2;

  tabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    tabsEl.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
    sectionsEl.querySelectorAll(".product-section").forEach((s) =>
      s.classList.toggle("active", s.id === `section-${btn.dataset.category}`)
    );
  });
}

function setupModal() {
  const modal = document.getElementById("viewer-modal");
  const title = document.getElementById("modal-title");
  const price = document.getElementById("modal-price");
  const promo = document.getElementById("modal-promo");
  const colors = document.getElementById("modal-colors");
  const creator = document.getElementById("modal-creator");
  const description = document.getElementById("modal-description");

  Gallery.init(
    document.getElementById("viewer-stage"),
    document.getElementById("viewer-frame"),
    document.getElementById("viewer-video"),
    document.getElementById("gallery-prev"),
    document.getElementById("gallery-next"),
    document.getElementById("gallery-dots")
  );

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".view-photos");
    if (!btn) return;
    const product = PRODUCTS.find((p) => p.id === btn.dataset.id);
    if (!product) return;

    title.textContent = product.name;
    price.textContent = formatPrice(product.price, product.priceNote);
    promo.textContent = product.promo ? "🔥 " + product.promo : "";
    promo.hidden = !product.promo;
    colors.innerHTML = colorList(product).length
      ? colorsHtml(product) + `<p class="colors-hint">Précise ta couleur quand tu me contactes.</p>`
      : "";
    colors.hidden = !colorList(product).length;
    creator.textContent = product.creator ? "Par " + product.creator : "";
    creator.hidden = !product.creator;
    description.textContent = product.description || "";
    description.hidden = !product.description;
    modal.classList.remove("hidden");
    Gallery.show(product);
  });

  function close() {
    modal.classList.add("hidden");
    Gallery.stop();
  }

  document.getElementById("modal-close").addEventListener("click", close);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

renderSections();
setupModal();
