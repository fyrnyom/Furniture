/* =========================================================
   FORME. Interactive Behaviors — Pure Vanilla JavaScript
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initHeroNavbarMotion();
  initHeaderAndMobileNav();
  renderCategories();
  initCategoryCarousel();
  renderProducts('All');
  renderStories();
  initModals();
  initFinderWizard();
  initConsultationForm();
  initActiveNavTracking();
});

/* -------------------------
   0. Hero & Navbar Motion (Progressive Enhancement)
-------------------------- */
function initHeroNavbarMotion() {
  const navPill = document.querySelector('.nav-pill');
  const heroSection = document.getElementById('home');
  const heroContent = document.querySelector('.hero-content');
  const heroImg = document.querySelector('.hero-img');

  if (!navPill || !heroSection || !heroContent || !heroImg) return;

  // Respect prefers-reduced-motion — leave everything immediately visible
  const prefersReduced = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  // Enable guarded initial state ONLY after JS runs successfully
  document.documentElement.classList.add('hero-motion-ready');

  // Always reveal the sticky navbar immediately on load (even if scrolled down)
  requestAnimationFrame(() => {
    navPill.classList.add('is-in');
    window.setTimeout(() => navPill.classList.add('is-settled'), 900);
  });

  const triggerHeroEntrance = () => {
    heroImg.classList.add('is-in');
    heroContent.classList.add('is-in');

    // After the longest animation finishes (~1.35s), clear animation locks
    // so hover/focus micro-interactions remain instant and crisp.
    window.setTimeout(() => {
      heroImg.classList.add('is-settled');
      heroContent.classList.add('is-settled');
    }, 1450);
  };

  // Trigger via IntersectionObserver when supported (handles mid-page reloads)
  if ('IntersectionObserver' in window) {
    let played = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !played) {
            played = true;
            requestAnimationFrame(() => requestAnimationFrame(triggerHeroEntrance));
            observer.disconnect();
          }
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(heroSection);

    // Safety fallback in case page loaded scrolled below hero
    window.setTimeout(() => {
      if (!played) {
        played = true;
        observer.disconnect();
        triggerHeroEntrance();
      }
    }, 600);
  } else {
    requestAnimationFrame(() => requestAnimationFrame(triggerHeroEntrance));
  }
}

/* -------------------------
   1. Header & Mobile Hamburger Nav
-------------------------- */
function initHeaderAndMobileNav() {
  const header = document.getElementById('siteHeader');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  // Subtle floating bar polish on scroll
  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  }, { passive: true });

  const toggleMenu = (forceClose = false) => {
    const isOpen = forceClose ? false : !hamburgerBtn.classList.contains('is-open');
    hamburgerBtn.classList.toggle('is-open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    hamburgerBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.classList.toggle('is-open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  };

  hamburgerBtn.addEventListener('click', () => toggleMenu());

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => toggleMenu(true));
  });

  // Close drawer when clicking a modal button inside it
  mobileDrawer.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => toggleMenu(true));
  });

  // Close mobile menu when resizing to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) toggleMenu(true);
  });
}

/* -------------------------
   2. Render & Drive Category Carousel
-------------------------- */
let currentSlide = 0;

function renderCategories() {
  const track = document.getElementById('categoryTrack');
  track.innerHTML = FORME_CATEGORIES.map(
    (cat) => `
      <button type="button" class="category-card" data-category-filter="${cat.filterTag}" data-category-name="${cat.name}">
        <div class="category-card-media">
          <img src="${cat.image}" alt="${cat.alt}" loading="lazy">
        </div>
        <div class="category-card-footer">
          <h3 class="category-card-title">${cat.name}</h3>
          <span class="card-explore-link">Explore <span aria-hidden="true">→</span></span>
        </div>
      </button>
    `
  ).join('');

  // Clicking a category card scrolls smoothly to Featured Collection and highlights matching pieces
  track.querySelectorAll('.category-card').forEach((card) => {
    card.addEventListener('click', () => {
      const catName = card.dataset.categoryName;
      const filterTag = card.dataset.categoryFilter;
      document.getElementById('collections').scrollIntoView({ behavior: 'smooth' });
      renderProducts(filterTag, true);
      showToast(`Showing pieces curated for ${catName}`);
    });
  });
}

function getVisibleCardsCount() {
  if (window.innerWidth <= 600) return 1;
  if (window.innerWidth <= 900) return 2;
  if (window.innerWidth <= 1100) return 3;
  return 4;
}

function initCategoryCarousel() {
  const viewport = document.getElementById('categoryViewport');
  const track = document.getElementById('categoryTrack');
  const prevBtn = document.getElementById('catPrevBtn');
  const nextBtn = document.getElementById('catNextBtn');
  const dotsWrap = document.getElementById('categoryDots');

  const getMaxSlide = () => Math.max(0, FORME_CATEGORIES.length - getVisibleCardsCount());

  const updateCarousel = () => {
    const maxSlide = getMaxSlide();
    currentSlide = Math.min(Math.max(currentSlide, 0), maxSlide);

    const firstCard = track.querySelector('.category-card');
    if (!firstCard) return;

    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap) || 24;
    const step = firstCard.getBoundingClientRect().width + gap;

    track.style.transform = `translateX(-${currentSlide * step}px)`;
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide >= maxSlide;

    // Render pagination dots
    dotsWrap.innerHTML = Array.from({ length: maxSlide + 1 }, (_, i) => `
      <button
        type="button"
        class="carousel-dot ${i === currentSlide ? 'is-active' : ''}"
        aria-label="Go to slide ${i + 1}"
        data-slide="${i}"
      ></button>
    `).join('');

    dotsWrap.querySelectorAll('.carousel-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        currentSlide = Number(dot.dataset.slide);
        updateCarousel();
      });
    });
  };

  prevBtn.addEventListener('click', () => {
    currentSlide -= 1;
    updateCarousel();
  });

  nextBtn.addEventListener('click', () => {
    currentSlide += 1;
    updateCarousel();
  });

  // Pointer drag / touch swipe support
  let pointerStartX = 0;
  let isDragging = false;

  viewport.addEventListener('pointerdown', (e) => {
    isDragging = true;
    pointerStartX = e.clientX;
  });

  viewport.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    const delta = e.clientX - pointerStartX;
    if (delta < -50 && currentSlide < getMaxSlide()) {
      currentSlide += 1;
      updateCarousel();
    } else if (delta > 50 && currentSlide > 0) {
      currentSlide -= 1;
      updateCarousel();
    }
  });

  viewport.addEventListener('pointerleave', () => {
    isDragging = false;
  });

  window.addEventListener('resize', updateCarousel);
  // Wait one frame for layout measurements
  requestAnimationFrame(updateCarousel);
}

/* -------------------------
   3. Featured Products Grid & Filter
-------------------------- */
let activeFilter = 'All';
let filterBarVisible = false;

function renderProducts(filter = 'All', showFilterBar = false) {
  activeFilter = filter;
  if (showFilterBar) filterBarVisible = true;

  const grid = document.getElementById('productGrid');
  const existingBar = document.getElementById('collectionFilterBar');

  if (filterBarVisible && !existingBar) {
    const categories = ['All', 'Sofas', 'Chairs', 'Tables', 'Cabinets'];
    const bar = document.createElement('div');
    bar.id = 'collectionFilterBar';
    bar.className = 'filter-bar';
    bar.innerHTML = categories.map((cat) => `
      <button type="button" class="filter-chip" data-filter="${cat}">${cat}</button>
    `).join('');
    grid.parentNode.insertBefore(bar, grid);

    bar.querySelectorAll('.filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => renderProducts(chip.dataset.filter, true));
    });
  }

  const barEl = document.getElementById('collectionFilterBar');
  if (barEl) {
    barEl.querySelectorAll('.filter-chip').forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.filter === activeFilter);
    });
  }

  const list = activeFilter === 'All'
    ? FORME_PRODUCTS
    : FORME_PRODUCTS.filter((p) => p.category === activeFilter);

  grid.innerHTML = list.map(
    (product) => `
      <article class="product-card" tabindex="0" role="button" aria-label="View details for ${product.name}" data-product-id="${product.id}">
        <div class="product-card-media">
          <img src="${product.image}" alt="${product.alt}" loading="lazy">
          <span class="product-card-badge">Quick View</span>
        </div>
        <div class="product-card-body">
          <p class="product-meta">${product.meta}</p>
          <div class="product-info-row">
            <h3 class="product-name">${product.name}</h3>
            <span class="product-price">${product.priceLabel}</span>
          </div>
        </div>
      </article>
    `
  ).join('');

  grid.querySelectorAll('.product-card').forEach((card) => {
    const open = () => openProductModal(card.dataset.productId);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  const viewAllBtn = document.getElementById('viewAllBtn');
  if (viewAllBtn && !viewAllBtn.dataset.bound) {
    viewAllBtn.dataset.bound = 'true';
    viewAllBtn.addEventListener('click', () => {
      renderProducts('All', true);
      showToast('Showing full Autumn / Winter Edit');
    });
  }
}

function openProductModal(productId) {
  const product = FORME_PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const content = document.getElementById('productModalContent');
  content.innerHTML = `
    <div class="product-modal-media">
      <img src="${product.image}" alt="${product.alt}">
    </div>
    <div class="product-modal-info">
      <p class="eyebrow">${product.meta}</p>
      <h2 class="modal-title" id="productModalTitle">${product.name}</h2>
      <p class="product-modal-price">${product.priceLabel}</p>
      <p class="product-modal-desc">${product.description}</p>
      <div class="product-specs">
        <div class="product-spec-row"><span>Dimensions</span><span>${product.dimensions}</span></div>
        <div class="product-spec-row"><span>Material</span><span>${product.material}</span></div>
        <div class="product-spec-row"><span>Origin</span><span>${product.origin}</span></div>
        <div class="product-spec-row"><span>Lead Time</span><span>${product.leadTime}</span></div>
      </div>
      <div class="product-modal-actions">
        <button type="button" class="btn btn-plum" id="inquirePieceBtn">Inquire About Piece</button>
        <button type="button" class="btn btn-outline" id="savePieceBtn">Save Piece</button>
      </div>
    </div>
  `;

  content.querySelector('#inquirePieceBtn').addEventListener('click', () => {
    closeAllModals();
    const notes = document.getElementById('consultNotes');
    notes.value = `Interested in the ${product.name} (${product.priceLabel}) — please share fabric/stone swatches and availability.`;
    openModal('consultationModal');
  });

  content.querySelector('#savePieceBtn').addEventListener('click', (e) => {
    e.currentTarget.textContent = 'Saved ✓';
    showToast(`${product.name} added to your saved list`);
  });

  openModal('productModal');
}

/* -------------------------
   4. Editorial Interior Inspiration
-------------------------- */
function renderStories() {
  const grid = document.getElementById('inspirationGrid');
  grid.innerHTML = FORME_STORIES.map(
    (story) => `
      <article
        class="story-card ${story.featured ? 'story-card--featured' : ''}"
        tabindex="0"
        role="button"
        aria-label="Read story: ${story.title}"
        data-story-id="${story.id}"
      >
        <div class="story-card-media">
          <img src="${story.image}" alt="${story.alt}" loading="lazy">
        </div>
        <div class="story-card-body">
          <p class="story-meta">${story.label}</p>
          <h3 class="story-title">${story.title}</h3>
          <p class="story-excerpt">${story.excerpt}</p>
          <span class="story-link">${story.ctaLabel} <span aria-hidden="true">→</span></span>
        </div>
      </article>
    `
  ).join('');

  grid.querySelectorAll('.story-card').forEach((card) => {
    const open = () => openStoryModal(card.dataset.storyId);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function openStoryModal(storyId) {
  const story = FORME_STORIES.find((s) => s.id === storyId);
  if (!story) return;

  const content = document.getElementById('storyModalContent');
  content.innerHTML = `
    <div class="story-modal-media">
      <img src="${story.image}" alt="${story.alt}">
    </div>
    <div class="story-modal-body">
      <p class="eyebrow">${story.label}</p>
      <h2 class="modal-title" id="storyModalTitle">${story.title}</h2>
      <div class="story-modal-text">
        ${story.paragraphs.map((p) => `<p>${p}</p>`).join('')}
      </div>
      <div style="display:flex; gap:12px; flex-wrap:wrap;">
        <button type="button" class="btn btn-plum" id="storyFilterBtn">${story.ctaLabel} →</button>
        <button type="button" class="btn btn-outline" data-close-modal>Close Story</button>
      </div>
    </div>
  `;

  content.querySelector('#storyFilterBtn').addEventListener('click', () => {
    closeAllModals();
    renderProducts(story.filterTag, true);
    document.getElementById('collections').scrollIntoView({ behavior: 'smooth' });
  });

  content.querySelector('[data-close-modal]').addEventListener('click', closeAllModals);

  openModal('storyModal');
}

/* -------------------------
   5. Modal Management
-------------------------- */
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeAllModals() {
  document.querySelectorAll('.modal-backdrop.is-open').forEach((modal) => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  });
  document.body.classList.remove('modal-open');
}

function initModals() {
  document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => openModal(trigger.dataset.openModal));
  });

  document.querySelectorAll('[data-switch-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      closeAllModals();
      openModal(trigger.dataset.switchModal);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });
}

/* -------------------------
   6. Guided Furniture Finder Wizard
-------------------------- */
function initFinderWizard() {
  const body = document.getElementById('finderWizardBody');
  const progressBar = document.getElementById('finderProgressBar');

  const steps = [
    {
      key: 'room',
      question: '01 · Which room are you furnishing?',
      options: [
        { label: 'Living Room', sub: 'Lounge, sofa & coffee tables' },
        { label: 'Dining Room', sub: 'Gathering tables & seating' },
        { label: 'Bedroom', sub: 'Restful timber & linen pieces' },
        { label: 'Workspace', sub: 'Quiet architectural study' }
      ]
    },
    {
      key: 'style',
      question: '02 · Choose your interior style',
      options: [
        { label: 'Warm Minimal', sub: 'Limewash, oak & quiet curves' },
        { label: 'Heritage Modern', sub: 'Walnut, saddle leather & brass' },
        { label: 'Sculptural Stone', sub: 'Travertine, linen & light' },
        { label: 'Architectural Craft', sub: 'Fluted joinery & rich shadow' }
      ]
    },
    {
      key: 'dimensions',
      question: '03 · Approximate room dimensions',
      options: [
        { label: 'Compact (Under 18 m²)', sub: 'Focused statement silhouettes' },
        { label: 'Medium (18 — 32 m²)', sub: 'Balanced modular groupings' },
        { label: 'Spacious (32 — 55 m²)', sub: 'Open-plan anchoring pieces' },
        { label: 'Grand Residence (55+ m²)', sub: 'Multi-zone custom layouts' }
      ]
    },
    {
      key: 'budget',
      question: '04 · Target investment range',
      options: [
        { label: 'Under $1,500', sub: 'Accent tables & objects' },
        { label: '$1,500 — $3,000', sub: 'Chairs & credenzas' },
        { label: '$3,000 — $5,500', sub: 'Signature sofas & sets' },
        { label: '$5,500+', sub: 'Full room curation' }
      ]
    }
  ];

  let stepIndex = 0;
  const answers = {};

  const renderStep = () => {
    const pct = ((stepIndex + 1) / (steps.length + 1)) * 100;
    progressBar.style.width = `${pct}%`;

    if (stepIndex >= steps.length) {
      renderResults();
      return;
    }

    const current = steps[stepIndex];
    body.innerHTML = `
      <p class="finder-question">${current.question}</p>
      <div class="finder-options">
        ${current.options.map((opt) => `
          <button type="button" class="finder-option ${answers[current.key] === opt.label ? 'is-selected' : ''}" data-value="${opt.label}">
            <strong>${opt.label}</strong>
            <span>${opt.sub}</span>
          </button>
        `).join('')}
      </div>
      <div class="finder-nav">
        <button type="button" class="btn btn-outline" id="finderBack" ${stepIndex === 0 ? 'disabled style="opacity:0.4;pointer-events:none;"' : ''}>← Back</button>
        <button type="button" class="btn btn-plum" id="finderNext">${stepIndex === steps.length - 1 ? 'See Recommendations →' : 'Next Step →'}</button>
      </div>
    `;

    body.querySelectorAll('.finder-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        answers[current.key] = btn.dataset.value;
        body.querySelectorAll('.finder-option').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
      });
    });

    body.querySelector('#finderBack').addEventListener('click', () => {
      if (stepIndex > 0) {
        stepIndex -= 1;
        renderStep();
      }
    });

    body.querySelector('#finderNext').addEventListener('click', () => {
      if (!answers[current.key]) {
        answers[current.key] = current.options[0].label;
      }
      stepIndex += 1;
      renderStep();
    });
  };

  const renderResults = () => {
    progressBar.style.width = '100%';
    // Match best two products based on room or style, defaulting to top picks
    const matches = FORME_PRODUCTS.filter(
      (p) => p.room === answers.room || p.style === answers.style
    );
    const recommended = matches.length >= 2
      ? matches.slice(0, 2)
      : FORME_PRODUCTS.slice(0, 2);

    body.innerHTML = `
      <p class="finder-question">Curated for your ${answers.room || 'space'}</p>
      <p style="font-size:13.5px; color:var(--color-text-secondary);">
        Based on <strong>${answers.style}</strong> · <strong>${answers.dimensions}</strong> · <strong>${answers.budget}</strong>
      </p>
      <div class="finder-results-grid">
        ${recommended.map((p) => `
          <button type="button" class="finder-result-card" data-open-prod="${p.id}">
            <img src="${p.image}" alt="${p.alt}">
            <div class="finder-result-card-body">
              <strong>${p.name}</strong>
              <span>${p.material} · ${p.priceLabel}</span>
            </div>
          </button>
        `).join('')}
      </div>
      <div class="finder-nav">
        <button type="button" class="btn btn-outline" id="finderRestart">Start Over</button>
        <button type="button" class="btn btn-plum" id="finderBook">Book Design Consultation</button>
      </div>
    `;

    body.querySelectorAll('[data-open-prod]').forEach((card) => {
      card.addEventListener('click', () => {
        closeAllModals();
        openProductModal(card.dataset.openProd);
      });
    });

    body.querySelector('#finderRestart').addEventListener('click', () => {
      stepIndex = 0;
      renderStep();
    });

    body.querySelector('#finderBook').addEventListener('click', () => {
      closeAllModals();
      document.getElementById('consultNotes').value =
        `Finder profile — Room: ${answers.room}, Style: ${answers.style}, Size: ${answers.dimensions}, Budget: ${answers.budget}.`;
      openModal('consultationModal');
    });
  };

  renderStep();
}

/* -------------------------
   7. Consultation Form Submission
-------------------------- */
function initConsultationForm() {
  const form = document.getElementById('consultationForm');
  const success = document.getElementById('consultSuccess');
  const dateInput = document.getElementById('consultDate');

  // Set default date to tomorrow
  const tomorrow = new Date(Date.now() + 86400000);
  dateInput.min = tomorrow.toISOString().split('T')[0];

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name');
    const room = data.get('room');
    const date = data.get('date');

    form.hidden = true;
    success.hidden = false;
    success.innerHTML = `
      <h3>Thank you, ${name}.</h3>
      <p>Your consultation request for your <strong>${room}</strong> on <strong>${date}</strong> has been received. A FORME. specialist will confirm within 24 hours.</p>
      <button type="button" class="btn btn-outline" style="margin-top:16px;" id="resetConsultBtn">Book Another Session</button>
    `;

    success.querySelector('#resetConsultBtn').addEventListener('click', () => {
      form.reset();
      form.hidden = false;
      success.hidden = true;
    });

    showToast('Consultation request sent');
  });
}

/* -------------------------
   8. Active Nav Link on Scroll
-------------------------- */
function initActiveNavTracking() {
  const links = document.querySelectorAll('.nav-link');
  const sections = ['home', 'collections', 'find-your-style', 'inspiration', 'visit-store']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 180;
    let currentId = 'home';

    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) currentId = sec.id;
    });

    links.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`);
    });
  }, { passive: true });
}

/* -------------------------
   9. Toast Notification Helper
-------------------------- */
let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2800);
}
