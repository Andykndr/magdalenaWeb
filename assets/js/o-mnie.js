const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 900) {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }
});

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

window.addEventListener('scroll', () => {
  document.getElementById('navbar')
    .classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

function initReveal() {
  const els = document.querySelectorAll('.reveal:not(.in-view)');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        observer.unobserve(e.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
  });

  els.forEach(el => observer.observe(el));
}

initReveal();