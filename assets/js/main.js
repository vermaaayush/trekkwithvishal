const WHATSAPP_NUMBER = '919876543210'; // Replace with actual number
const WHATSAPP_MSG    = encodeURIComponent('Hi! I\'m interested in joining a trek with TrekkwithVishal. Please share details.');

// ── Preloader ──
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    // Small timeout to ensure the user actually gets a glimpse of the animated logo
    // if the page loaded too fast from cache.
    setTimeout(() => {
      preloader.classList.add('preloader-hidden');
    }, 450);
  }
});

// ── Navbar Scroll ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// ── Hamburger Menu ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileOverlay = document.getElementById('mobileMenu');

if (hamburger && mobileMenu && navbar) {
  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    navbar.classList.toggle('menu-open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
      navbar.classList.remove('menu-open');
      document.body.style.overflow = '';
    });
  });
}

// ── WhatsApp Helper ──
function openWhatsApp(customMsg) {
  const msg = customMsg ? encodeURIComponent(customMsg) : WHATSAPP_MSG;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
}

// ── Fade-up Intersection Observer ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(el => {
    if (el.isIntersecting) {
      el.target.classList.add('visible');
      observer.unobserve(el.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ── Counter Animation ──
function animateCounter(el, target, suffix = '') {
  const duration = 2000;
  const start = performance.now();
  const update = (time) => {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const statsSection = document.querySelector('.hero-stats');
if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      document.querySelectorAll('[data-count]').forEach(el => {
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        animateCounter(el, target, suffix);
      });
      statsObserver.disconnect();
    }
  }, { threshold: 0.5 });
  statsObserver.observe(statsSection);
}

// ── Tabs (Upcoming Treks) ──
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    tabBtns.forEach(b => b.classList.remove('active'));
    tabPanels.forEach(p => { p.style.display = 'none'; p.classList.remove('visible'); });
    btn.classList.add('active');
    const panel = document.getElementById(target);
    if (panel) {
      panel.style.display = 'grid';
      setTimeout(() => panel.classList.add('visible'), 10);
    }
  });
});

// Show first tab by default
if (tabPanels.length > 0) {
  tabPanels.forEach((p, i) => {
    p.style.display = i === 0 ? 'grid' : 'none';
    if (i === 0) setTimeout(() => p.classList.add('visible'), 100);
  });
}

// ── Hero bg ──
const heroBg = document.querySelector('.hero-bg');
// JS scroll parallax removed as requested

// ── Contact Form ──
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name    = document.getElementById('cf-name')?.value || '';
    const phone   = document.getElementById('cf-phone')?.value || '';
    const message = document.getElementById('cf-message')?.value || '';
    const msg = `Hi! I'm ${name} (${phone}). ${message}`;
    openWhatsApp(msg);
  });
}

// ── Active nav link highlighting ──
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 160) cur = s.id;
  });
  navLinkEls.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href')?.includes(cur));
  });
}, { passive: true });
