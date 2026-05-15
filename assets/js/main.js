const PAGE_META = {
  home: {
    title: 'Magdalena Cieślak · Psychoterapia i Rozwój Osobisty · Warszawa',
    desc: 'Magdalena Cieślak — psychoterapeutka w nurcie Gestalt z 20-letnim doświadczeniem. Psychoterapia indywidualna, terapia par i szkolenia. Warszawa + online.',
    url: 'https://www.magdalenacieslak.eu/'
  },
  'o-mnie': {
    title: 'O mnie · Magdalena Cieślak Psychoterapia',
    desc: 'Kim jestem — wykształcenie, doświadczenie i wartości. Psychoterapeutka Gestalt, trenerka z 20-letnim stażem. Warszawa i online.',
    url: 'https://www.magdalenacieslak.eu/o-mnie'
  },
  psychoterapia: {
    title: 'Psychoterapia Gestalt · Magdalena Cieślak · Warszawa',
    desc: 'Psychoterapia indywidualna i par w nurcie Gestalt. Konsultacje, terapia cotygodniowa, sesje online. 230 zł / 50 min.',
    url: 'https://www.magdalenacieslak.eu/psychoterapia'
  },
  szkolenia: {
    title: 'Szkolenia dla organizacji · Magdalena Cieślak',
    desc: 'Programy rozwojowe dla firm: przywództwo, komunikacja, stres, zdrowie psychiczne w pracy. 20 lat doświadczenia trenerskiego.',
    url: 'https://www.magdalenacieslak.eu/szkolenia'
  },
  kontakt: {
    title: 'Kontakt · Umów sesję · Magdalena Cieślak',
    desc: 'Skontaktuj się z Magdaleną Cieślak — umów sesję psychoterapeutyczną lub zapytaj o szkolenie. Tel: 508 011 030. Warszawa Bielany.',
    url: 'https://www.magdalenacieslak.eu/kontakt'
  }
};

// ===== PAGE ROUTING ===== видалити після інтеграції з сервером i prawdziwymi URL-ami
function showPage(id, pushState = true) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById('page-' + id);
  if (!page) return;
  page.classList.add('active');

  // Update nav active state
  document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
    a.classList.toggle('active', a.dataset.page === id);
  });

  // Update URL hash (SEO-friendly for single-file, real URLs when on proper server)
  const slug = id === 'home' ? '' : id;
  if (pushState) {
    history.pushState({ page: id }, '', '#' + (id === 'home' ? '' : id));
    // Also try to update <link rel="canonical"> and meta tags
    updateMeta(id);
  }

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Trigger reveal animations on the newly visible page
  setTimeout(initReveal, 80);
}
// видалити після інтеграції з сервером i prawdziwymi URL-ами
function updateMeta(id) {
  const m = PAGE_META[id] || PAGE_META.home;
  document.title = m.title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', m.desc);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', m.title);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', m.desc);
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute('content', m.url);
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute('href', m.url);
}

// Handle hash on page load видалити після інтеграції з серверem i prawdziwymi URL-ami
function handleHashRoute() {
  const hash = window.location.hash.replace('#', '').trim();
  const validPages = ['home', 'o-mnie', 'psychoterapia', 'szkolenia', 'kontakt'];
  const target = hash && validPages.includes(hash) ? hash : 'home';
  showPage(target, false);
  updateMeta(target);
}

window.addEventListener('popstate', (e) => {
  if (e.state && e.state.page) showPage(e.state.page, false);
  else handleHashRoute();
});
handleHashRoute();

// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

function closeMobile() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

// Fix #4: close mobile menu on resize to desktop
window.addEventListener('resize', () => {
  if (window.innerWidth > 900) {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ===== NAV SCROLL =====
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ===== SCROLL REVEAL =====
function initReveal() {
  const els = document.querySelectorAll('.page.active .reveal:not(.in-view)');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  els.forEach(el => observer.observe(el));
}

// ===== ACCORDION =====
function toggleAccordion(btn) {
  const item = btn.closest('.accordion-item');
  const body = item.querySelector('.accordion-body');
  const isOpen = item.classList.contains('open');

  document.querySelectorAll('.accordion-item').forEach(i => {
    i.classList.remove('open');
    i.querySelector('.accordion-body').classList.remove('open');
  });

  if (!isOpen) {
    item.classList.add('open');
    body.classList.add('open');
  }
}

// ===== EDU TABS =====
function switchTab(btn, panelId) {
  btn.closest('.edu-tabs')
    .querySelectorAll('.edu-tab')
    .forEach(t => t.classList.remove('active'));

  btn.classList.add('active');

  document.querySelectorAll('.edu-panel')
    .forEach(p => p.classList.remove('active'));

  document.getElementById('panel-' + panelId)
    .classList.add('active');
}

// ===== TRAINING TABS =====
function switchTrainingTab(btn, panelId) {
  btn.closest('.training-tabs').querySelectorAll('.training-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.training-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('tp-' + panelId).classList.add('active');
}

// ===== SCROLL PROGRESS =====
window.addEventListener('scroll', () => {
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docH > 0 ? (window.scrollY / docH) * 100 : 0;
  document.documentElement.style.setProperty('--scroll-progress', progress + '%');
}, { passive: true });