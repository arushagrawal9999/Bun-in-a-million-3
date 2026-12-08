/* ==========================================================================
   BUN IN A MILLION — INTERACTIVE ENGINE & 60FPS ANIMATION CONTROLLER
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initScrollProgressAndParallax();
  initStickyHeader();
  initMegaMenu();
  initMobileNav();
  initSearchDrawer();
  initHeroSlider();
  initHomePopularGrid();
  initFullMenuPage();
  initGalleryPage();
  initBookingPage();
  initContactPage();
  initNewsletterForms();
  initScrollReveal();
});

function getBasePrefix() {
  return window.location.pathname.includes("/pages/") ? ".." : ".";
}

function getAssetImg(slug) {
  const clean = slug.replace(/\.(svg|jpg|jpeg|png|webp)$/i, "");
  return `${getBasePrefix()}/assets/images/${clean}.jpg`;
}

function getFallbackSvg(slug) {
  const clean = (slug || "food-fallback").replace(/\.(svg|jpg|jpeg|png|webp)$/i, "");
  return `${getBasePrefix()}/assets/images/${clean}.svg`;
}

/* 1. Hardware-Accelerated Scroll Progress & Subtle Parallax */
function initScrollProgressAndParallax() {
  const bar = document.getElementById("scrollProgressBar");
  const sparkles = document.querySelectorAll(".sparkle-decor");
  let ticking = false;

  const updateScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

    if (bar) {
      bar.style.transform = `scaleX(${progress})`;
    }

    if (sparkles.length && scrollTop < 900) {
      sparkles.forEach((sp, i) => {
        const speed = i === 0 ? -0.045 : 0.035;
        sp.style.transform = `translate3d(0, ${scrollTop * speed}px, 0)`;
      });
    }

    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateScroll();
}

/* 2. Sticky Header Elevation on Scroll */
function initStickyHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* 3. Mega-Menu Dropdown */
function initMegaMenu() {
  const trigger = document.getElementById("megaMenuTrigger");
  const megaMenu = document.getElementById("megaMenu");
  if (!trigger || !megaMenu) return;

  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const isOpen = megaMenu.classList.toggle("is-open");
    trigger.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (e) => {
    if (!megaMenu.contains(e.target) && !trigger.contains(e.target)) {
      megaMenu.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      megaMenu.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
    }
  });
}

/* 4. Mobile Navigation Drawer */
function initMobileNav() {
  const toggle = document.getElementById("mobileMenuToggle");
  const nav = document.getElementById("primaryNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-mobile-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

/* 5. Live Search Overlay Drawer */
function initSearchDrawer() {
  const openBtns = document.querySelectorAll("[data-open-search]");
  const drawer = document.getElementById("searchDrawer");
  const closeBtn = document.getElementById("closeSearchBtn");
  const input = document.getElementById("liveSearchInput");
  const resultsBox = document.getElementById("liveSearchResults");

  if (!drawer || !input || !resultsBox) return;

  const renderResults = (term = "") => {
    const q = term.trim().toLowerCase();
    const matches = BUN_DATA.menuItems.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
    );

    const prefix = getBasePrefix();
    resultsBox.innerHTML = matches.length
      ? matches
          .slice(0, 6)
          .map(
            (item) => `
          <a href="${prefix}/pages/menu.html?cat=${item.category}" class="search-result-row">
            <div>
              <strong>${item.name}</strong>
              <div style="font-size:0.82rem;color:var(--ink-secondary)">${item.category.toUpperCase()} • ${item.diet === "veg" ? "100% Veg" : "Non-Veg"}</div>
            </div>
            <span style="font-weight:800;color:var(--accent-orange)">₹${item.price} →</span>
          </a>`
          )
          .join("")
      : `<p style="padding:1rem;color:var(--ink-secondary);text-align:center;">No cravings matched "${term}". Try "Paneer", "Butter Chicken", "Fries", or "Kit Kat".</p>`;
  };

  openBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      drawer.classList.add("is-open");
      renderResults("");
      setTimeout(() => input.focus(), 80);
    })
  );

  if (closeBtn) {
    closeBtn.addEventListener("click", () => drawer.classList.remove("is-open"));
  }

  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) drawer.classList.remove("is-open");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") drawer.classList.remove("is-open");
  });

  input.addEventListener("input", (e) => renderResults(e.target.value));
}

/* 6. Hero Showcase Smooth Crossfade Slider */
function initHeroSlider() {
  const slideImgs = document.querySelectorAll(".hero-slide-layer");
  const badgeEl = document.getElementById("heroSlideBadge");
  const titleEl = document.getElementById("heroSlideTitle");
  const priceEl = document.getElementById("heroSlidePrice");
  const descEl = document.getElementById("heroSlideDesc");
  const dots = document.querySelectorAll(".hero-dot");

  if (!slideImgs.length || !dots.length) return;

  let current = 0;
  const slides = BUN_DATA.heroSlides;

  const setSlide = (idx) => {
    current = idx;
    const s = slides[idx];

    slideImgs.forEach((img, i) => {
      img.classList.toggle("is-active", i === idx);
    });

    if (badgeEl) badgeEl.textContent = s.badge;
    if (titleEl) titleEl.textContent = s.title;
    if (priceEl) priceEl.textContent = s.price;
    if (descEl) descEl.textContent = s.desc;

    dots.forEach((d, i) => d.classList.toggle("active", i === idx));
  };

  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => setSlide(idx));
  });

  setInterval(() => {
    setSlide((current + 1) % slides.length);
  }, 5500);
}

/* Reusable Menu Card HTML Builder */
function buildMenuCardHTML(item, index = 0) {
  const imgSrc = getAssetImg(item.slug);
  const fallback = getFallbackSvg(item.slug);
  const prefix = getBasePrefix();
  const delayAttr = `data-reveal-delay="${(index % 3) + 1}"`;

  return `
    <article class="menu-card" data-reveal ${delayAttr}>
      <div class="menu-card-media">
        <img src="${imgSrc}" alt="${item.name}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}'">
        <span class="diet-badge ${item.diet}">
          <span class="diet-dot"></span>
          ${item.diet === "veg" ? "Veg" : "Non-Veg"}
        </span>
        <span class="prep-badge">⏱ ${item.prepTime}</span>
      </div>
      <div class="menu-card-body">
        <div class="menu-card-top">
          <h3 class="title-sm">${item.name}</h3>
          <span class="menu-card-price">₹${item.price}</span>
        </div>
        <p class="menu-card-desc">${item.desc}</p>
        <div class="menu-card-tags">
          ${item.tags.map((t) => `<span class="tag-chip">${t}</span>`).join("")}
        </div>
        <div style="margin-top:0.75rem;display:flex;justify-content:space-between;align-items:center;">
          <a href="${prefix}/pages/booking.html" style="font-size:0.84rem;font-weight:800;color:var(--accent-orange);">Reserve for Dine-In →</a>
          <a href="https://wa.me/${BUN_DATA.business.phoneRaw}?text=${encodeURIComponent("Hi Bun in a Million! I'd like to order: " + item.name)}" target="_blank" rel="noopener" style="font-size:0.82rem;font-weight:700;color:var(--ink-secondary);">Quick Order ↗</a>
        </div>
      </div>
    </article>
  `;
}

/* 7. Homepage "Most Popular" Category Filter Grid */
function initHomePopularGrid() {
  const grid = document.getElementById("homePopularGrid");
  const filterBtns = document.querySelectorAll("#homeFilterBar .filter-pill");
  if (!grid) return;

  const render = (cat) => {
    const filtered =
      cat === "all"
        ? BUN_DATA.menuItems.filter((i) => i.popular)
        : BUN_DATA.menuItems.filter((i) => i.category === cat);
    grid.innerHTML = filtered
      .slice(0, 6)
      .map((item, idx) => buildMenuCardHTML(item, idx))
      .join("");
    initScrollReveal();
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      render(btn.dataset.category);
    });
  });

  render("all");
}

/* 8. Full Menu Page Interactive Filtering */
function initFullMenuPage() {
  const grid = document.getElementById("fullMenuGrid");
  if (!grid) return;

  const catBtns = document.querySelectorAll("[data-menu-cat]");
  const dietBtns = document.querySelectorAll("[data-menu-diet]");
  const searchInput = document.getElementById("menuPageSearch");

  const params = new URLSearchParams(window.location.search);
  let activeCat = params.get("cat") || "all";
  let activeDiet = "all";
  let searchQuery = "";

  catBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.menuCat === activeCat);
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.menuCat;
      catBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      render();
    });
  });

  dietBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeDiet = btn.dataset.menuDiet;
      dietBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      render();
    });
  }

  function render() {
    const items = BUN_DATA.menuItems.filter((item) => {
      const matchCat = activeCat === "all" || item.category === activeCat;
      const matchDiet = activeDiet === "all" || item.diet === activeDiet;
      const matchSearch =
        !searchQuery ||
        item.name.toLowerCase().includes(searchQuery) ||
        item.desc.toLowerCase().includes(searchQuery);
      return matchCat && matchDiet && matchSearch;
    });

    grid.innerHTML = items.length
      ? items.map((item, idx) => buildMenuCardHTML(item, idx)).join("")
      : `<div style="grid-column:1/-1;text-align:center;padding:3rem;background:var(--bg-card);border-radius:var(--radius-xl);">
           <h3 class="title-sm">No dishes match that exact filter</h3>
           <p style="color:var(--ink-secondary);margin-top:0.5rem;">Try switching back to "All Items" or clearing your search.</p>
         </div>`;
    initScrollReveal();
  }

  render();
}

/* 9. Gallery Page Masonry + Lightbox */
function initGalleryPage() {
  const grid = document.getElementById("galleryMasonryGrid");
  const lightbox = document.getElementById("galleryLightbox");
  if (!grid) return;

  const filterBtns = document.querySelectorAll("[data-gal-cat]");
  const fallback = getFallbackSvg(item.slug);

  const render = (cat) => {
    const list =
      cat === "all"
        ? BUN_DATA.galleryItems
        : BUN_DATA.galleryItems.filter((g) => g.category === cat);

    grid.innerHTML = list
      .map((g, idx) => {
        const imgSrc = getAssetImg(g.slug);
        return `
      <figure class="gallery-brick" data-reveal data-reveal-delay="${(idx % 3) + 1}" data-img="${imgSrc}" data-title="${g.title}" data-caption="${g.caption}">
        <img src="${imgSrc}" alt="${g.title}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}'">
        <figcaption class="gallery-caption">
          <span class="eyebrow" style="margin-bottom:0.25rem;">${g.category}</span>
          <h3 class="title-sm" style="font-size:1.05rem;">${g.title}</h3>
          <p style="font-size:0.85rem;color:var(--ink-secondary);margin-top:0.25rem;">${g.caption}</p>
        </figcaption>
      </figure>`;
      })
      .join("");

    grid.querySelectorAll(".gallery-brick").forEach((card) => {
      card.addEventListener("click", () => {
        if (!lightbox) return;
        document.getElementById("lightboxImg").src = card.dataset.img;
        document.getElementById("lightboxTitle").textContent = card.dataset.title;
        document.getElementById("lightboxCaption").textContent = card.dataset.caption;
        lightbox.classList.add("is-open");
      });
    });

    initScrollReveal();
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      render(btn.dataset.galCat);
    });
  });

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox || e.target.id === "closeLightboxBtn") {
        lightbox.classList.remove("is-open");
      }
    });
  }

  render("all");
}

/* 10. Interactive Table Booking Page */
function initBookingPage() {
  const form = document.getElementById("tableBookingForm");
  if (!form) return;

  const dateInput = document.getElementById("bookingDate");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.value = today;
    dateInput.min = today;
  }

  const slotBtns = document.querySelectorAll(".slot-btn");
  const hiddenSlot = document.getElementById("selectedTimeSlot");
  slotBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      slotBtns.forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      if (hiddenSlot) hiddenSlot.value = btn.textContent.trim();
    });
  });

  const modal = document.getElementById("bookingConfirmModal");
  const closeModalBtn = document.getElementById("closeBookingModal");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("guestName").value.trim();
    const phone = document.getElementById("guestPhone").value.trim();
    const guests = document.getElementById("guestCount").value;
    const date = dateInput ? dateInput.value : "Today";
    const time = hiddenSlot ? hiddenSlot.value : "7:30 PM";
    const zone = document.getElementById("seatingZone").value;

    const summaryEl = document.getElementById("bookingSummaryText");
    const waLink = document.getElementById("bookingWhatsAppLink");

    if (summaryEl) {
      summaryEl.innerHTML = `
        <strong>${name}</strong>, your table for <strong>${guests}</strong> in the <strong>${zone}</strong> is locked in for <strong>${date} at ${time}</strong> at 303, Mall Rd, South Civil Lines, Jabalpur.
      `;
    }

    if (waLink) {
      const msg = `Hi Bun in a Million! Table Booking Request:%0A• Name: ${name}%0A• Phone: ${phone}%0A• Guests: ${guests}%0A• Date & Time: ${date} at ${time}%0A• Seating: ${zone}`;
      waLink.href = `https://wa.me/${BUN_DATA.business.phoneRaw}?text=${msg}`;
    }

    if (modal) modal.classList.add("is-open");
  });

  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener("click", () => modal.classList.remove("is-open"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("is-open");
    });
  }
}

/* 11. Contact Page Form */
function initContactPage() {
  const form = document.getElementById("contactPageForm");
  const status = document.getElementById("contactFormStatus");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    status.style.display = "block";
    status.textContent = `Thanks ${name}! Our Civil Lines team got your message and will reply shortly.`;
    form.reset();
  });
}

/* 12. Newsletter Signup Forms */
function initNewsletterForms() {
  document.querySelectorAll(".js-newsletter-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input[type='email']");
      const msg = form.querySelector(".newsletter-feedback");
      if (msg && input) {
        msg.textContent = `You're in! Watch ${input.value} for secret burger drops & Jabalpur student deals.`;
        input.value = "";
      }
    });
  });
}

/* 13. Smooth IntersectionObserver Scroll Reveal */
function initScrollReveal() {
  const els = document.querySelectorAll("[data-reveal]:not(.is-visible)");
  if (!els.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          requestAnimationFrame(() => {
            entry.target.classList.add("is-visible");
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
  );

  els.forEach((el) => observer.observe(el));
}
