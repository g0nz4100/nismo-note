// ===== FADE UP ON SCROLL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  nav.style.boxShadow = window.scrollY > 50
    ? '0 4px 30px rgba(224,0,0,0.2)'
    : 'none';
});

// ===== ACTIVE NAV LINK =====
const currentPath = window.location.pathname.endsWith('/')
  ? `${window.location.pathname}index.html`
  : window.location.pathname;
document.querySelectorAll('.nav-link').forEach(link => {
  const href = link.getAttribute('href');
  if (href && new URL(href, window.location.href).pathname === currentPath) {
    link.classList.add('active');
  }
});

// ===== HERO PHOTO FALLBACKS =====
document.querySelectorAll('.hero-photo-image').forEach(image => {
  const updateVisibility = () => {
    const isLoaded = image.complete && image.naturalWidth > 0;
    image.classList.toggle('is-loaded', isLoaded);
    image.nextElementSibling.hidden = isLoaded;
  };

  image.addEventListener('load', updateVisibility);
  image.addEventListener('error', updateVisibility);
  if (image.complete) updateVisibility();
});

document.querySelectorAll('.hero-photo-image, .gallery-carousel img').forEach(image => {
  image.draggable = false;
  image.addEventListener('contextmenu', event => event.preventDefault());
  image.addEventListener('dragstart', event => event.preventDefault());
});

document.querySelectorAll('.hero-photo-wrap, .gallery-carousel').forEach(container => {
  container.addEventListener('contextmenu', event => event.preventDefault());
});

// ===== SPEED LINES =====
const hero = document.querySelector('.hero');
if (hero) {
  const container = document.createElement('div');
  container.className = 'hero-speed-lines';

  const configs = [
    { top: '15%', duration: 2.2, delay: 0,    width: 12 },
    { top: '28%', duration: 1.8, delay: 0.4,  width: 8  },
    { top: '42%', duration: 2.6, delay: 0.9,  width: 18 },
    { top: '55%', duration: 1.6, delay: 0.2,  width: 10 },
    { top: '67%', duration: 2.0, delay: 1.1,  width: 14 },
    { top: '78%', duration: 2.4, delay: 0.6,  width: 9  },
    { top: '88%', duration: 1.9, delay: 1.4,  width: 16 },
    { top: '33%', duration: 3.0, delay: 1.8,  width: 22 },
    { top: '60%', duration: 2.1, delay: 2.2,  width: 11 },
    { top: '20%', duration: 1.7, delay: 2.8,  width: 7  },
  ];

  configs.forEach(cfg => {
    const line = document.createElement('div');
    line.className = 'speed-line';
    line.style.top = cfg.top;
    line.style.animationDuration = cfg.duration + 's';
    line.style.animationDelay = cfg.delay + 's';
    line.style.width = cfg.width + '%';
    container.appendChild(line);
  });

  hero.appendChild(container);

  // Relanzar líneas en loop con variación aleatoria
  setInterval(() => {
    const lines = container.querySelectorAll('.speed-line');
    lines.forEach(line => {
      const newDelay = (Math.random() * 2).toFixed(2);
      const newDuration = (1.5 + Math.random() * 1.8).toFixed(2);
      line.style.animationDelay = newDelay + 's';
      line.style.animationDuration = newDuration + 's';
    });
  }, 6000);
}

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const duration = 1800;
  const steps = 60;
  const increment = target / steps;
  let current = 0;
  let step = 0;

  // Efecto easing (ease-out)
  const timer = setInterval(() => {
    step++;
    const progress = step / steps;
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    current = Math.floor(target * eased);

    el.textContent = current.toLocaleString() + suffix;

    if (step >= steps) {
      el.textContent = target.toLocaleString() + suffix;
      clearInterval(timer);
    }
  }, duration / steps);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting && !e.target.dataset.animated) {
      e.target.dataset.animated = true;
      // Pequeño delay visual entre contadores
      const index = [...document.querySelectorAll('[data-target]')].indexOf(e.target);
      setTimeout(() => animateCounter(e.target), index * 150);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));
