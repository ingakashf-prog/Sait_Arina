// Небольшая корзина на localStorage.
// Комментарии оставлены, чтобы было проще заменить на реальный бэкенд/CMS.

const STORAGE_KEY = "arina_cart_v1";

/** @typedef {{ id: string, name: string, price: number, color: string, size: string, qty: number }} CartLine */

/** @returns {CartLine[]} */
function getCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

/** @param {CartLine[]} cart */
function setCart(cart) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  updateCartBadges();
}

function cartCount(cart) {
  return cart.reduce((sum, l) => sum + (Number(l.qty) || 0), 0);
}

function cartTotal(cart) {
  return cart.reduce((sum, l) => sum + (Number(l.qty) || 0) * (Number(l.price) || 0), 0);
}

function formatRUB(v) {
  try {
    return new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB", maximumFractionDigits: 0 }).format(v);
  } catch {
    return `${v} ₽`;
  }
}

function updateCartBadges() {
  const cart = getCart();
  const count = cartCount(cart);
  document.querySelectorAll("[data-cart-badge]").forEach((el) => {
    el.textContent = String(count);
    el.style.display = count > 0 ? "inline-flex" : "none";
  });
}

function upsertLine(newLine) {
  const cart = getCart();
  const key = `${newLine.id}__${newLine.size}__${newLine.color}`;
  const idx = cart.findIndex((l) => `${l.id}__${l.size}__${l.color}` === key);
  if (idx >= 0) {
    cart[idx].qty = Math.min(99, (Number(cart[idx].qty) || 0) + (Number(newLine.qty) || 0));
  } else {
    cart.push({ ...newLine, qty: Math.min(99, Number(newLine.qty) || 1) });
  }
  setCart(cart);
}

function removeLine(index) {
  const cart = getCart();
  cart.splice(index, 1);
  setCart(cart);
}

function setQty(index, qty) {
  const cart = getCart();
  const q = Math.max(1, Math.min(99, Number(qty) || 1));
  cart[index].qty = q;
  setCart(cart);
}

function bindMobileMenu() {
  const burger = document.querySelector("[data-burger]");
  const panel = document.querySelector("[data-mobile]");
  const close = document.querySelector("[data-mobile-close]");
  if (!burger || !panel) return;

  const setOpen = (open) => {
    panel.style.display = open ? "block" : "none";
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
  };

  burger.addEventListener("click", () => setOpen(panel.style.display !== "block"));
  close?.addEventListener("click", () => setOpen(false));
  panel.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });

  setOpen(false);
}

function renderCartPage() {
  const root = document.querySelector("[data-cart-root]");
  if (!root) return;

  const cart = getCart();
  const list = root.querySelector("[data-cart-list]");
  const totalEl = root.querySelector("[data-cart-total]");
  const countEl = root.querySelector("[data-cart-count]");

  if (countEl) countEl.textContent = String(cartCount(cart));
  if (totalEl) totalEl.textContent = formatRUB(cartTotal(cart));

  if (!list) return;
  list.innerHTML = "";

  if (cart.length === 0) {
    list.innerHTML = `<div class="card"><div class="card__body">
      <h3 class="card__title">Корзина пуста</h3>
      <p class="card__text">Перейдите в каталог и добавьте товары.</p>
      <div class="row"><a class="btn btn--primary" href="./catalog.html">В каталог</a></div>
    </div></div>`;
    return;
  }

  cart.forEach((line, idx) => {
    const item = document.createElement("div");
    item.className = "cartItem";
    item.innerHTML = `
      <div class="thumb" aria-hidden="true"></div>
      <div>
        <h4>${escapeHtml(line.name)}</h4>
        <div class="meta">Цвет: ${escapeHtml(line.color)} • Размер: ${escapeHtml(line.size)}</div>
        <div class="meta">Цена: ${formatRUB(Number(line.price) || 0)}</div>
      </div>
      <div class="actionsCell" style="display:flex; gap:10px; align-items:center; justify-content:flex-end; flex-wrap:wrap;">
        <div class="qty" aria-label="Количество">
          <button type="button" data-qty-dec>-</button>
          <input type="number" min="1" max="99" value="${Number(line.qty) || 1}" inputmode="numeric" data-qty-input />
          <button type="button" data-qty-inc>+</button>
        </div>
        <button class="smallBtn danger" type="button" data-remove>Удалить</button>
      </div>
    `;
    item.querySelector("[data-remove]")?.addEventListener("click", () => {
      removeLine(idx);
      renderCartPage();
    });
    item.querySelector("[data-qty-dec]")?.addEventListener("click", () => {
      setQty(idx, (Number(line.qty) || 1) - 1);
      renderCartPage();
    });
    item.querySelector("[data-qty-inc]")?.addEventListener("click", () => {
      setQty(idx, (Number(line.qty) || 1) + 1);
      renderCartPage();
    });
    item.querySelector("[data-qty-input]")?.addEventListener("change", (e) => {
      setQty(idx, e.target.value);
      renderCartPage();
    });
    list.appendChild(item);
  });
}

function bindAddToCart() {
  document.querySelectorAll("[data-add-to-cart]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id") || "";
      const name = btn.getAttribute("data-name") || "Товар";
      const price = Number(btn.getAttribute("data-price") || 0);
      const color = btn.getAttribute("data-color") || "Тёмно‑синий";
      const sizeSel = document.querySelector("[data-size-select]");
      const size = (sizeSel && sizeSel.value) ? sizeSel.value : (btn.getAttribute("data-size") || "128");

      upsertLine({ id, name, price, color, size, qty: 1 });

      const toast = document.querySelector("[data-toast]");
      if (toast) {
        toast.style.display = "block";
        window.setTimeout(() => (toast.style.display = "none"), 2400);
      }
    });
  });
}

function bindCatalogQuickAdd() {
  document.querySelectorAll("[data-quick-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id") || "";
      const name = btn.getAttribute("data-name") || "Товар";
      const price = Number(btn.getAttribute("data-price") || 0);
      const color = btn.getAttribute("data-color") || "Тёмно‑синий";
      const size = btn.getAttribute("data-size") || "128";
      upsertLine({ id, name, price, color, size, qty: 1 });
    });
  });
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function init() {
  bindMobileMenu();
  updateCartBadges();
  bindAddToCart();
  bindCatalogQuickAdd();
  renderCartPage();

  // Year
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
}

document.addEventListener("DOMContentLoaded", init);

