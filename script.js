/* =========================================================
   SETUP
========================================================= */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.getElementById('year').textContent = new Date().getFullYear();

/* =========================================================
   NAV: scrolled background + mobile menu
========================================================= */
const siteNav = document.getElementById('siteNav');
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll', () => {
  siteNav.classList.toggle('scrolled', window.scrollY > 12);
}, { passive: true });

navToggle.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  navToggle.innerHTML = open
    ? '<svg width="22" height="22"><use href="#i-close"/></svg>'
    : '<svg width="22" height="22"><use href="#i-menu"/></svg>';
});

document.querySelectorAll('.mobile-link, .mobile-resume').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.innerHTML = '<svg width="22" height="22"><use href="#i-menu"/></svg>';
  });
});

/* =========================================================
   SCROLL PROGRESS BAR
========================================================= */
const progressBar = document.getElementById('progressBar');
function updateProgress() {
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  progressBar.style.width = scrolled + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

/* =========================================================
   CIRCUIT RAIL (build + active tracking)
========================================================= */
const railSections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'discipline', label: 'Discipline' },
  { id: 'vision', label: 'Vision' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'achievements', label: 'Milestones' },
  { id: 'projects', label: 'Projects' },
  { id: 'future', label: 'Future' },
  { id: 'contact', label: 'Contact' },
];

const circuitRail = document.getElementById('circuitRail');
const track = document.createElement('div');
track.className = 'circuit-rail-track';
circuitRail.appendChild(track);

railSections.forEach(sec => {
  const a = document.createElement('a');
  a.href = '#' + sec.id;
  a.className = 'circuit-rail-node';
  a.dataset.target = sec.id;
  a.innerHTML = `<span class="circuit-rail-label">${sec.label}</span><span class="circuit-rail-dot"></span>`;
  circuitRail.appendChild(a);
});

const railNodes = circuitRail.querySelectorAll('.circuit-rail-node');
const navLinkEls = document.querySelectorAll('.nav-link');

function setActive(id) {
  railNodes.forEach(n => n.classList.toggle('active', n.dataset.target === id));
  navLinkEls.forEach(n => n.classList.toggle('active', n.getAttribute('href') === '#' + id));
}

const sectionEls = railSections
  .map(s => document.getElementById(s.id))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) setActive(entry.target.id);
  });
}, { rootMargin: '-45% 0px -45% 0px' });

sectionEls.forEach(el => sectionObserver.observe(el));

/* =========================================================
   HERO TYPING EFFECT
========================================================= */
const roles = ['Embedded Systems Engineer', 'Software Developer', 'Hardware Design Engineer', 'IoT Specialist'];
const typedEl = document.getElementById('typedText');

if (reduceMotion) {
  typedEl.textContent = roles[0];
} else {
  let roleIndex = 0, charIndex = 0, deleting = false;

  function typeLoop() {
    const current = roles[roleIndex];
    if (!deleting) {
      charIndex++;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1600);
        return;
      }
      setTimeout(typeLoop, 65);
    } else {
      charIndex--;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeLoop, 400);
        return;
      }
      setTimeout(typeLoop, 30);
    }
  }
  typeLoop();
}

/* =========================================================
   SCROLL REVEAL
========================================================= */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* =========================================================
   SKILL BARS
========================================================= */
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-item').forEach(item => {
        const fill = item.querySelector('.skill-fill');
        fill.style.width = item.dataset.level + '%';
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.skills-grid').forEach(el => skillObserver.observe(el));

/* =========================================================
   ACHIEVEMENT CARDS — tap to flip on touch devices
========================================================= */
document.querySelectorAll('.achievement-card').forEach(card => {
  card.addEventListener('click', () => card.classList.toggle('flipped'));
});
const flipStyle = document.createElement('style');
flipStyle.textContent = `
.achievement-card.flipped .achievement-front{transform:rotateY(-180deg)}
.achievement-card.flipped .achievement-back{transform:rotateY(0)}
`;
document.head.appendChild(flipStyle);

/* =========================================================
   CONTACT FORM
========================================================= */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  const fields = {
    name: { el: document.getElementById('name'), msg: 'Please enter your name.' },
    email: { el: document.getElementById('email'), msg: 'Please enter a valid email address.' },
    message: { el: document.getElementById('message'), msg: 'Please enter a message.' },
  };

  Object.entries(fields).forEach(([key, field]) => {
    const errorEl = contactForm.querySelector(`.form-error[data-for="${key}"]`);
    let fieldValid = field.el.value.trim().length > 0;
    if (key === 'email' && fieldValid) {
      fieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.el.value.trim());
    }
    errorEl.textContent = fieldValid ? '' : field.msg;
    field.el.style.borderColor = fieldValid ? '' : '#f87171';
    if (!fieldValid) valid = false;
  });

  if (!valid) {
    formSuccess.classList.remove('show');
    return;
  }

  const name = fields.name.el.value.trim();
  const email = fields.email.el.value.trim();
  const message = fields.message.el.value.trim();

  const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

  window.location.href = `mailto:benakattishreyas@gmail.com?subject=${subject}&body=${body}`;

  formSuccess.classList.add('show');
  contactForm.reset();
});

/* =========================================================
   HERO CIRCUIT CANVAS BACKGROUND
========================================================= */
const canvas = document.getElementById('circuitCanvas');
const ctx = canvas.getContext('2d');
const hero = document.querySelector('.hero');

let nodes = [];
let edges = [];
let pulses = [];
let w, h;

function resizeCanvas() {
  w = canvas.width = hero.offsetWidth;
  h = canvas.height = hero.offsetHeight;
  buildNetwork();
}

function buildNetwork() {
  nodes = [];
  edges = [];
  pulses = [];

  const cols = Math.max(6, Math.round(w / 130));
  const rows = Math.max(4, Math.round(h / 130));
  const cellW = w / cols;
  const cellH = h / rows;

  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      nodes.push({
        x: c * cellW + (Math.random() - 0.5) * cellW * 0.5,
        y: r * cellH + (Math.random() - 0.5) * cellH * 0.5,
        r: Math.random() < 0.12 ? 2.6 : 0,
      });
    }
  }

  const cellsPerRow = cols + 1;
  nodes.forEach((node, i) => {
    const col = i % cellsPerRow;
    const row = Math.floor(i / cellsPerRow);
    if (col < cols && Math.random() < 0.55) edges.push([i, i + 1]);
    if (row < rows && Math.random() < 0.55) edges.push([i, i + cellsPerRow]);
  });

  const pulseCount = Math.min(14, Math.floor(edges.length / 6));
  for (let i = 0; i < pulseCount; i++) {
    pulses.push({
      edge: edges[Math.floor(Math.random() * edges.length)],
      t: Math.random(),
      speed: 0.0025 + Math.random() * 0.004,
    });
  }
}

function draw() {
  ctx.clearRect(0, 0, w, h);

  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(139, 92, 246, 0.10)';
  edges.forEach(([a, b]) => {
    const n1 = nodes[a], n2 = nodes[b];
    ctx.beginPath();
    ctx.moveTo(n1.x, n1.y);
    ctx.lineTo(n2.x, n2.y);
    ctx.stroke();
  });

  nodes.forEach(n => {
    if (n.r > 0) {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.fill();
    }
  });

  pulses.forEach(p => {
    const [a, b] = p.edge;
    const n1 = nodes[a], n2 = nodes[b];
    const x = n1.x + (n2.x - n1.x) * p.t;
    const y = n1.y + (n2.y - n1.y) * p.t;

    const grad = ctx.createRadialGradient(x, y, 0, x, y, 7);
    grad.addColorStop(0, 'rgba(167, 139, 250, 0.9)');
    grad.addColorStop(1, 'rgba(167, 139, 250, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x, y, 1.8, 0, Math.PI * 2);
    ctx.fillStyle = '#a78bfa';
    ctx.fill();

    if (!reduceMotion) {
      p.t += p.speed;
      if (p.t > 1) {
        p.t = 0;
        p.edge = edges[Math.floor(Math.random() * edges.length)];
      }
    }
  });

  if (!reduceMotion) requestAnimationFrame(draw);
}

resizeCanvas();
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(resizeCanvas, 200);
});

requestAnimationFrame(draw);
