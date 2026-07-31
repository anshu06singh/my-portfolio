/* ============================================================
   ANSHU SINGH — PORTFOLIO  |  script.js
   Canvas particles · Loader · Typewriter · Scroll reveals ·
   Skill bars · Counter · Tabs · Cursor · Form handler
   ============================================================ */

/* ─────────── 1. CUSTOM CURSOR ─────────── */
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

(function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
})();

document.querySelectorAll('a, button, .skill-card, .project-card, .trait-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('active');
    cursorFollower.classList.add('active');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('active');
    cursorFollower.classList.remove('active');
  });
});

/* ─────────── 2. PARTICLE CANVAS ─────────── */
const canvas = document.getElementById('bg-canvas');
const ctx    = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x   = Math.random() * canvas.width;
    this.y   = Math.random() * canvas.height;
    this.vx  = (Math.random() - 0.5) * 0.3;
    this.vy  = (Math.random() - 0.5) * 0.3;
    this.r   = Math.random() * 1.5 + 0.5;
    this.a   = Math.random() * 0.4 + 0.1;
    this.hue = Math.random() > 0.5 ? 210 : 260; // blue or purple
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${this.hue},90%,70%,${this.a})`;
    ctx.fill();
  }
}

for (let i = 0; i < 120; i++) particles.push(new Particle());

function connectParticles() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        ctx.strokeStyle = `rgba(79,156,249,${0.08 * (1 - dist / 100)})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}

function animateCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  connectParticles();
  requestAnimationFrame(animateCanvas);
}
animateCanvas();

/* ─────────── 3. LOADER ─────────── */
const loader     = document.getElementById('loader');
const loaderFill = document.getElementById('loader-fill');
const loaderText = document.getElementById('loader-text');
const loadSteps  = ['Loading assets...', 'Building UI...', 'Almost there...', 'Welcome!'];
let progress = 0;

const loaderInterval = setInterval(() => {
  progress += Math.random() * 18 + 8;
  if (progress >= 100) { progress = 100; clearInterval(loaderInterval); }
  loaderFill.style.width = progress + '%';
  const idx = Math.min(Math.floor(progress / 25), loadSteps.length - 1);
  loaderText.textContent = loadSteps[idx];
  if (progress === 100) {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = 'auto';
      startAnimations();
    }, 400);
  }
}, 150);

document.body.style.overflow = 'hidden';

/* ─────────── 4. NAVBAR ─────────── */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('scroll-top').classList.toggle('visible', window.scrollY > 400);
  highlightNav();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

function highlightNav() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.section === current);
  });
}

/* ─────────── 5. SCROLL TOP ─────────── */
document.getElementById('scroll-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ─────────── 6. TYPEWRITER ─────────── */
const typewriterEl = document.getElementById('typewriter');
const phrases = [
  'REST APIs',
  'Backend Systems',
  'Secure Architectures',
  'ML Models',
  'Scalable Apps',
];
let phraseIdx = 0, charIdx = 0, isDeleting = false;

function typeWriter() {
  const currentPhrase = phrases[phraseIdx];
  if (isDeleting) {
    typewriterEl.textContent = currentPhrase.substring(0, charIdx - 1);
    charIdx--;
  } else {
    typewriterEl.textContent = currentPhrase.substring(0, charIdx + 1);
    charIdx++;
  }

  if (!isDeleting && charIdx === currentPhrase.length) {
    isDeleting = true;
    setTimeout(typeWriter, 1800);
    return;
  }
  if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
    setTimeout(typeWriter, 400);
    return;
  }
  setTimeout(typeWriter, isDeleting ? 60 : 90);
}

/* ─────────── 7. SCROLL REVEAL ─────────── */
function setupReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ─────────── 8. SKILL BARS ─────────── */
function setupSkillBars() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target.querySelector('.skill-bar');
        if (bar) bar.style.width = bar.dataset.level + '%';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.skill-card').forEach(card => observer.observe(card));
}

/* ─────────── 9. COUNTER ANIMATION ─────────── */
function animateCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        let current = 0;
        const step = target / 40;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) { el.textContent = target + '+'; clearInterval(timer); }
          else el.textContent = Math.floor(current);
        }, 40);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-number').forEach(el => observer.observe(el));
}

/* ─────────── 10. SKILL TABS ─────────── */
document.querySelectorAll('.skill-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.skill-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const selected = tab.dataset.tab;
    document.querySelectorAll('.skill-card').forEach(card => {
      const matches = selected === 'all' || card.dataset.category === selected;
      card.classList.toggle('hidden', !matches);
      if (matches) {
        // Re-trigger bar animation
        const bar = card.querySelector('.skill-bar');
        if (bar) { bar.style.width = '0%'; setTimeout(() => { bar.style.width = bar.dataset.level + '%'; }, 100); }
      }
    });
  });
});

/* ─────────── 11. CONTACT FORM ─────────── */
function handleFormSubmit(e) {
  e.preventDefault();
  const btn     = document.getElementById('submit-btn');
  const btnText = document.getElementById('btn-text');
  const success = document.getElementById('form-success');

  btn.disabled  = true;
  btnText.textContent = 'Sending...';

  // Simulate sending (replace with real EmailJS / Formspree call)
  setTimeout(() => {
    btnText.textContent = 'Send Message';
    btn.disabled = false;
    success.classList.add('show');
    e.target.reset();
    setTimeout(() => success.classList.remove('show'), 5000);
  }, 1500);
}

/* ─────────── 12. SMOOTH ANCHOR LINKS ─────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ─────────── 13. START ANIMATIONS ─────────── */
function startAnimations() {
  typeWriter();
  setupReveal();
  setupSkillBars();
  animateCounters();
}

/* Fallback: start immediately if loader already done */
window.addEventListener('load', () => {
  if (loader.classList.contains('hidden')) startAnimations();
});
