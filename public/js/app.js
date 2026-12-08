document.addEventListener("DOMContentLoaded", async () => {
  const floorPreviewList = document.getElementById("floorPreviewList");
  const offersGrid = document.getElementById("offersGrid");
  const categoryFilters = document.getElementById("categoryFilters");
  const storesGrid = document.getElementById("storesGrid");
  const storeSearch = document.getElementById("storeSearch");
  const facilitiesGrid = document.getElementById("facilitiesGrid");

  let allStores = [];
  let activeCategory = "All";

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderFloors(floors) {
    floorPreviewList.innerHTML = floors
      .map(
        (f) => `
        <li>
          <strong>${escapeHtml(f.level)}</strong>
          <span>${escapeHtml(f.summary)}</span>
        </li>
      `
      )
      .join("");
  }

  function renderOffers(offers) {
    offersGrid.innerHTML = offers
      .map(
        (offer) => `
        <article class="offer-card">
          <div class="offer-top">
            <span class="offer-badge">${escapeHtml(offer.badge)}</span>
            <span class="offer-discount">${escapeHtml(offer.discount)}</span>
          </div>
          <h3>${escapeHtml(offer.title)}</h3>
          <p>${escapeHtml(offer.details)}</p>
          <span class="offer-validity">${escapeHtml(offer.validity)}</span>
        </article>
      `
      )
      .join("");
  }

  function renderFacilities(facilities) {
    facilitiesGrid.innerHTML = facilities
      .map(
        (fac) => `
        <article class="facility-card">
          <h3>${escapeHtml(fac.name)}</h3>
          <p class="facility-loc">${escapeHtml(fac.location)}</p>
          <p class="facility-details">${escapeHtml(fac.details)}</p>
        </article>
      `
      )
      .join("");
  }

  function renderCategoryFilters(stores) {
    const categories = ["All", ...new Set(stores.map((s) => s.category))];
    categoryFilters.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-pill ${cat === activeCategory ? "active" : ""}"
          data-category="${escapeHtml(cat)}"
          role="tab"
          aria-selected="${cat === activeCategory}"
        >
          ${escapeHtml(cat)}
        </button>
      `
      )
      .join("");

    categoryFilters.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        renderCategoryFilters(allStores);
        renderStores();
      });
    });
  }

  function renderStores() {
    const query = storeSearch.value.trim().toLowerCase();
    const filtered = allStores.filter((store) => {
      const matchesCat = activeCategory === "All" || store.category === activeCategory;
      const matchesQuery =
        !query ||
        store.name.toLowerCase().includes(query) ||
        store.category.toLowerCase().includes(query) ||
        store.floor.toLowerCase().includes(query) ||
        store.description.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (filtered.length === 0) {
      storesGrid.innerHTML = `
        <div class="empty-state">
          No stores match your filter. Try asking the <strong>Smart Mall AI Assistant</strong> in the bottom-right corner!
        </div>
      `;
      return;
    }

    storesGrid.innerHTML = filtered
      .map(
        (store) => `
        <article class="store-card">
          <div class="store-meta">
            <span class="store-category">${escapeHtml(store.category)}</span>
            <span class="store-floor">${escapeHtml(store.floor)}</span>
          </div>
          <h3>${escapeHtml(store.name)}</h3>
          <div class="store-location">${escapeHtml(store.location)}</div>
          <p class="store-desc">${escapeHtml(store.description)}</p>
          ${
            store.offer
              ? `<div class="store-offer-tag">✦ ${escapeHtml(store.offer)}</div>`
              : ""
          }
        </article>
      `
      )
      .join("");
  }

  storeSearch.addEventListener("input", renderStores);

  // Wire "Ask AI" buttons on page to open and optionally trigger a question
  document.getElementById("openChatFromHeader")?.addEventListener("click", () => {
    window.SmartMallChat?.open();
  });

  document.getElementById("openChatFromHero")?.addEventListener("click", () => {
    window.SmartMallChat?.open();
  });

  document.querySelectorAll("[data-ask-ai]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prompt = btn.getAttribute("data-ask-ai");
      window.SmartMallChat?.openAndAsk(prompt);
    });
  });

  // Load mall data
  try {
    const res = await fetch("/api/mall-data");
    if (!res.ok) throw new Error("Failed to load mall data");
    const data = await res.json();

    allStores = data.stores || [];
    renderFloors(data.floors || []);
    renderOffers(data.offers || []);
    renderFacilities(data.facilities || []);
    renderCategoryFilters(allStores);
    renderStores();
  } catch (err) {
    console.error(err);
    storesGrid.innerHTML = `<div class="empty-state">Unable to load store directory right now.</div>`;
  }
});
