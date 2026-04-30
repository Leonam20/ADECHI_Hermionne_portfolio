/* ============================================
   HERMIONNE O. ADECHI — PORTFOLIO
   JavaScript — Interactions & Animations
============================================ */

'use strict';

/* ── CURSOR ──────────────────────────────── */
const cursorDot  = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

if (cursorDot && cursorRing) {
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top  = mouseY + 'px';
  });

  // Smooth ring follow
  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effect on interactive elements
  const hoverEls = document.querySelectorAll('a, button, .expertise-card, .case-card, .tech-tag, .contact-card');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
  });
}

/* ── NAVIGATION ──────────────────────────── */
const nav = document.querySelector('nav');
const scrollProgress = document.querySelector('.scroll-progress');
const backTop = document.querySelector('.back-top');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navAnchors = document.querySelectorAll('.nav-links a');

// Scroll behavior
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const maxScroll = document.body.scrollHeight - window.innerHeight;

  // Nav style
  if (scrolled > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }

  // Progress bar
  if (scrollProgress) {
    const pct = (scrolled / maxScroll) * 100;
    scrollProgress.style.width = pct + '%';
  }

  // Back to top
  if (backTop) {
    if (scrolled > 400) {
      backTop.classList.add('show');
    } else {
      backTop.classList.remove('show');
    }
  }

  // Active nav link
  const sections = document.querySelectorAll('section[id]');
  sections.forEach(section => {
    const top    = section.offsetTop - 120;
    const bottom = top + section.offsetHeight;
    const id     = section.getAttribute('id');
    const anchor = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (anchor) {
      if (scrolled >= top && scrolled < bottom) {
        navAnchors.forEach(a => a.classList.remove('active'));
        anchor.classList.add('active');
      }
    }
  });
});

// Hamburger toggle
if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    hamburger.classList.toggle('active');
    if (hamburger.classList.contains('active')) {
      spans[0].style.transform = 'rotate(45deg) translate(4px, 4px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(4px, -4px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });
}

// Close mobile nav on link click (includes nav-cta-mobile)
navAnchors.forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    if (hamburger) {
      hamburger.classList.remove('active');
      hamburger.querySelectorAll('span').forEach(s => {
        s.style.transform = '';
        s.style.opacity = '';
      });
    }
  });
});

/* ── SCROLL REVEAL ───────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── LANGUAGE BARS ───────────────────────── */
const langObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.lang-fill').forEach(bar => {
        bar.classList.add('visible');
      });
    }
  });
}, { threshold: 0.5 });

const langGrid = document.querySelector('.lang-grid');
if (langGrid) langObserver.observe(langGrid);

/* ── COUNTER ANIMATION ───────────────────── */
function animateCounter(el, target, duration = 1800) {
  const isDecimal = String(target).includes('.');
  let start = 0;
  const increment = target / (duration / 16);

  function step() {
    start += increment;
    if (start >= target) {
      el.textContent = isDecimal ? target.toFixed(1) : Math.floor(target);
      return;
    }
    el.textContent = isDecimal ? start.toFixed(1) : Math.floor(start);
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-num[data-count]').forEach(el => {
        const target = parseFloat(el.getAttribute('data-count'));
        animateCounter(el, target);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

/* ── CASE CARDS — STAR METHOD TABS ──────── */
// Smooth scroll + highlight on case card entry
const caseObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateX(0)';
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.case-card').forEach((card, i) => {
  card.style.opacity = '0';
  card.style.transform = i % 2 === 0 ? 'translateX(-30px)' : 'translateX(30px)';
  card.style.transition = `opacity .7s ease ${i * 0.15}s, transform .7s ease ${i * 0.15}s`;
  caseObserver.observe(card);
});

/* ── EXPERTISE CARDS — TILT EFFECT ──────── */
document.querySelectorAll('.expertise-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect  = card.getBoundingClientRect();
    const cx    = rect.left + rect.width / 2;
    const cy    = rect.top  + rect.height / 2;
    const dx    = (e.clientX - cx) / (rect.width / 2);
    const dy    = (e.clientY - cy) / (rect.height / 2);
    card.style.transform = `translateY(-5px) rotateX(${-dy * 4}deg) rotateY(${dx * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ── TIMELINE — STAGGER REVEAL ───────────── */
const timelineItems = document.querySelectorAll('.timeline-item');
const timelineObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateX(0)';
      }, 80);
      timelineObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

timelineItems.forEach((item, i) => {
  item.style.opacity = '0';
  item.style.transform = 'translateX(-20px)';
  item.style.transition = `opacity .6s ease ${i * 0.08}s, transform .6s ease ${i * 0.08}s`;
  timelineObserver.observe(item);
});

/* ── TECH TAGS — WAVE HOVER ──────────────── */
document.querySelectorAll('.tech-items').forEach(group => {
  const tags = group.querySelectorAll('.tech-tag');
  group.addEventListener('mouseenter', () => {
    tags.forEach((tag, i) => {
      tag.style.transitionDelay = `${i * 30}ms`;
    });
  });
  group.addEventListener('mouseleave', () => {
    tags.forEach(tag => { tag.style.transitionDelay = '0ms'; });
  });
});

/* ── SMOOTH ANCHOR SCROLL ────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── BACK TO TOP ─────────────────────────── */
if (backTop) {
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ── PAGE LOAD ───────────────────────────── */
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

console.log('%c✦ Hermionne O. ADECHI — Portfolio', 'color:#C29472;font-family:serif;font-size:14px;font-style:italic');
console.log('%c L\'Architecte de la Croissance', 'color:#1B263B;font-size:11px;font-weight:600;letter-spacing:2px');
