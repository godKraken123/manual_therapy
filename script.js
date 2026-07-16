// Header scroll state — only toggles shadow/border, never background color (no flash)
const header = document.getElementById('siteHeader');
const scrollTopBtn = document.getElementById('scrollTopBtn');

function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 12);
  scrollTopBtn.classList.toggle('visible', window.scrollY > 600);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

function setMenu(open) {
  mobileMenu.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}

menuToggle.addEventListener('click', () => {
  setMenu(!mobileMenu.classList.contains('open'));
});
mobileMenu.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => setMenu(false));
});

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
);
revealEls.forEach((el) => io.observe(el));

// Gallery modal
const modalBackdrop = document.getElementById('modalBackdrop');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalSuitable = document.getElementById('modalSuitable');
const modalDuration = document.getElementById('modalDuration');
const modalEffect = document.getElementById('modalEffect');
const modalClose = document.getElementById('modalClose');
const modalCta = document.getElementById('modalCta');

let lastFocused = null;

function openModal(card) {
  const data = card.dataset;
  modalImage.src = data.image;
  modalImage.alt = data.title;
  modalTitle.textContent = data.title;
  modalDescription.textContent = data.description;
  modalSuitable.textContent = data.suitable;
  modalDuration.textContent = data.duration;
  modalEffect.textContent = data.effect;
  modalBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
  lastFocused = document.activeElement;
  modalClose.focus();
}

function closeModal() {
  modalBackdrop.classList.remove('open');
  document.body.style.overflow = '';
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll('.gallery-card').forEach((card) => {
  card.addEventListener('click', () => openModal(card));
});

modalClose.addEventListener('click', closeModal);
modalCta.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    setMenu(false);
  }
});
