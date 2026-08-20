/* =========================================================
   MAIN.JS — rendering + scroll animation
   You shouldn't need to touch this file. Edit works.js instead.
   ========================================================= */

document.getElementById('year').textContent = new Date().getFullYear();

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const regMarkSVG = `<span class="reg-mark"><svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="7" stroke="currentColor" stroke-width="1"/><line x1="12" y1="0" x2="12" y2="24" stroke="currentColor" stroke-width="1"/><line x1="0" y1="12" x2="24" y2="12" stroke="currentColor" stroke-width="1"/></svg></span>`;

/* ---------- featured grid (top 3-up) ---------- */

const featuredGrid = document.getElementById('featuredGrid');
const featuredItems = WORKS.filter(w => w.featured);

featuredGrid.innerHTML = featuredItems.map(w => `
  <a class="featured-card crop reveal" href="${w.link || '#'}">
    <div class="fig"><img src="${w.image}" alt="${w.title} — ${w.desc}" loading="lazy"></div>
    <div class="cap">
      <span class="eyebrow">${regMarkSVG}${w.tag}</span>
      <h3>${w.title}</h3>
      <p>${w.desc}</p>
    </div>
  </a>
`).join('');

/* ---------- full case-study archive ---------- */

const caseList = document.getElementById('caseList');

function renderCases(list) {
  caseList.innerHTML = list.map((w, i) => `
    <article class="case-row reveal" data-category="${w.category}">
      <div class="case-thumb crop">
        <img src="${w.image}" alt="${w.title} — ${w.desc}" loading="lazy">
      </div>
      <div class="case-info">
        <span class="eyebrow">${regMarkSVG}${w.tag} — ${String(i + 1).padStart(2, '0')}</span>
        <h3>${w.title}</h3>
        <p>${w.desc}</p>
      </div>
      <a href="${w.link || '#'}" class="case-link">View project ↗</a>
    </article>
  `).join('');
}

renderCases(WORKS);

/* ---------- filters ---------- */

document.getElementById('filterRow').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const filter = btn.dataset.filter;
  const filtered = filter === 'All' ? WORKS : WORKS.filter(w => w.category === filter);
  renderCases(filtered);
  if (window.gsap && window.ScrollTrigger) {
    ScrollTrigger.refresh();
    initReveals('.case-row');
  }
});

/* ---------- client list (deduped, from WORKS titles) ---------- */

const clientNames = [...new Set(WORKS.map(w => w.title))];
document.getElementById('clientList').innerHTML = clientNames.map((name, i) => `
  <div class="client-row">
    <span>${name}</span>
    <span class="no">${String(i + 1).padStart(2, '0')}</span>
  </div>
`).join('');

/* ---------- GSAP scroll animation ---------- */

if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger);

  // Hero: registration marks resolve into alignment on load
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  if (!reduceMotion) {
    heroTl
      .fromTo('.reg-layer.c', { x: -14, y: 6, opacity: 0.9 }, { x: 0, y: 0, duration: 1.1 }, 0.1)
      .fromTo('.reg-layer.y', { x: 14, y: -6, opacity: 0.7 }, { x: 0, y: 0, duration: 1.1 }, 0.1)
      .from('.hero-eyebrow', { opacity: 0, y: 10, duration: 0.6 }, 0)
      .from('.hero-sub', { opacity: 0, y: 14, duration: 0.7 }, 0.5)
      .from('.hero-cta', { opacity: 0, y: 14, duration: 0.7 }, 0.6);
  }

  function initReveals(scope) {
    gsap.utils.toArray(scope || '.reveal').forEach((el) => {
      gsap.fromTo(el, { opacity: 0, y: 28 }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      });
    });
  }
  initReveals();

  // section titles + spec sheets + about photo
  gsap.utils.toArray('h2.section-title, .spec-sheet, .about-lede, .about-photo').forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 24,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    });
  });

  gsap.utils.toArray('.client-row').forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      x: -16,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 92%' }
    });
  });

  // service rows
  gsap.utils.toArray('.service-row').forEach((el) => {
    gsap.from(el, {
      opacity: 0, y: 20, duration: 0.7, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%' }
    });
  });

  // experience rows
  gsap.utils.toArray('.exp-item').forEach((el) => {
    gsap.from(el, {
      opacity: 0, y: 20, duration: 0.7, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 92%' }
    });
  });
}
