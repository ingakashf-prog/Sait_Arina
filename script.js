(() => {
  const qs = (s, el = document) => el.querySelector(s);
  const qsa = (s, el = document) => Array.from(el.querySelectorAll(s));

  // Footer year
  const yearEl = qs("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile menu
  const burger = qs(".burger");
  const mobile = qs("#mobileMenu");
  const closeBtn = qs("[data-close-menu]");

  const setMenuOpen = (open) => {
    if (!mobile || !burger) return;
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    mobile.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  };

  burger?.addEventListener("click", () => setMenuOpen(mobile?.hidden ?? true));
  closeBtn?.addEventListener("click", () => setMenuOpen(false));
  qsa(".mobile__link").forEach((a) => a.addEventListener("click", () => setMenuOpen(false)));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenuOpen(false);
  });

  // Catalog filter
  const chips = qsa("[data-filter]");
  const cards = qsa(".card[data-tags]");
  const applyFilter = (key) => {
    cards.forEach((c) => {
      const tags = (c.getAttribute("data-tags") || "").split(/\s+/).filter(Boolean);
      const show = key === "all" ? true : tags.includes(key);
      c.style.display = show ? "" : "none";
    });
  };

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((x) => {
        x.classList.remove("is-active");
        x.setAttribute("aria-selected", "false");
      });
      chip.classList.add("is-active");
      chip.setAttribute("aria-selected", "true");
      applyFilter(chip.getAttribute("data-filter") || "all");
    });
  });

  // Prefill item in form
  const prefillInput = qs("#prefillItem");
  qsa("[data-prefill]").forEach((link) => {
    link.addEventListener("click", () => {
      const text = link.getAttribute("data-prefill") || "";
      if (prefillInput && text) prefillInput.value = text;
    });
  });

  // Form validation + fake submit
  const form = qs("#orderForm");
  const toast = qs("#toast");
  const setError = (name, msg) => {
    const el = qs(`[data-error-for="${CSS.escape(name)}"]`);
    if (el) el.textContent = msg || "";
  };

  const normalizePhone = (v) => v.replace(/[^\d+]/g, "");
  const isPhoneOk = (v) => {
    const n = normalizePhone(v);
    const digits = n.replace(/[^\d]/g, "");
    return digits.length >= 10;
  };

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form) return;

    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const who = String(fd.get("for") || "").trim();

    let ok = true;
    setError("name", "");
    setError("phone", "");
    setError("for", "");

    if (name.length < 2) {
      setError("name", "Введите имя (минимум 2 символа).");
      ok = false;
    }
    if (!isPhoneOk(phone)) {
      setError("phone", "Введите корректный телефон (минимум 10 цифр).");
      ok = false;
    }
    if (!who) {
      setError("for", "Выберите: девочка или мальчик.");
      ok = false;
    }

    if (!ok) return;

    // Здесь можно подключить реальную отправку (Telegram bot / email / CRM).
    form.reset();
    if (prefillInput) prefillInput.value = "";
    if (toast) {
      toast.hidden = false;
      window.setTimeout(() => {
        toast.hidden = true;
      }, 4200);
    }
  });
})();
