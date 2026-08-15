// ============ Shared helpers ============
const byId = (id) => document.getElementById(id);
const each = (selector, fn, root = document) => root.querySelectorAll(selector).forEach(fn);

// Single owner of the body scroll lock, shared by the mobile menu and the modal
function lockScroll(locked) {
  document.body.style.overflow = locked ? 'hidden' : '';
}

// Toggle a class from a scroll threshold
function toggleAtScroll(el, className, threshold) {
  el.classList.toggle(className, window.scrollY > threshold);
}

// ============ Header scroll state ============
// Only toggles shadow/border, never background color (no flash)
const header = byId('siteHeader');
const scrollTopBtn = byId('scrollTopBtn');

function onScroll() {
  toggleAtScroll(header, 'scrolled', 12);
  toggleAtScroll(scrollTopBtn, 'visible', 600);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============ Mobile menu ============
const menuToggle = byId('menuToggle');
const mobileMenu = byId('mobileMenu');

function setMenu(open) {
  mobileMenu.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  lockScroll(open);
}

menuToggle.addEventListener('click', () => {
  setMenu(!mobileMenu.classList.contains('open'));
});
each('a', (a) => a.addEventListener('click', () => setMenu(false)), mobileMenu);

// ============ Reveal on scroll ============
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
each('.reveal', (el) => io.observe(el));

// ============ Gallery modal ============
// Maps a gallery card's data-* attribute to the element that displays it
const MODAL_TEXT_FIELDS = {
  title: 'modalTitle',
  description: 'modalDescription',
  suitable: 'modalSuitable',
  duration: 'modalDuration',
  effect: 'modalEffect',
};

const modalBackdrop = byId('modalBackdrop');
const modalImage = byId('modalImage');
const modalClose = byId('modalClose');

let lastFocused = null;

function openModal(card) {
  const data = card.dataset;
  modalImage.src = data.image;
  modalImage.alt = data.title;
  Object.entries(MODAL_TEXT_FIELDS).forEach(([key, id]) => {
    byId(id).textContent = data[key];
  });
  modalBackdrop.classList.add('open');
  lockScroll(true);
  lastFocused = document.activeElement;
  modalClose.focus();
}

function closeModal() {
  modalBackdrop.classList.remove('open');
  lockScroll(false);
  if (lastFocused) lastFocused.focus();
}

each('.gallery-card', (card) => {
  card.addEventListener('click', () => openModal(card));
});

each('#modalClose, #modalCta', (el) => el.addEventListener('click', closeModal));
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    setMenu(false);
  }
});

// ============ Footer year ============
byId('year').textContent = new Date().getFullYear();
