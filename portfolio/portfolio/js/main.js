/* ============================================================
   Dev Portfolio — main.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------
     CUSTOM CURSOR
     ---------------------------------------------------------- */
  const cursor    = document.getElementById('cursor');
  const ring      = document.getElementById('cursorRing');
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  (function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  })();

  document.querySelectorAll('a, button, .project-card, .skill-category').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '20px'; cursor.style.height = '20px';
      ring.style.width   = '60px'; ring.style.height   = '60px';
      ring.style.borderColor = 'rgba(201,168,76,0.8)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '10px'; cursor.style.height = '10px';
      ring.style.width   = '36px'; ring.style.height   = '36px';
      ring.style.borderColor = 'rgba(201,168,76,0.5)';
    });
  });

  /* ----------------------------------------------------------
     SCROLL PROGRESS BAR + NAV SCROLL CLASS
     ---------------------------------------------------------- */
  const navbar      = document.getElementById('navbar');
  const progressBar = document.getElementById('progressBar');

  window.addEventListener('scroll', () => {
    const scroll   = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.transform = `scaleX(${scroll / maxScroll})`;
    navbar.classList.toggle('scrolled', scroll > 60);
  }, { passive: true });

  /* ----------------------------------------------------------
     INTERSECTION OBSERVER — REVEAL ANIMATIONS
     ---------------------------------------------------------- */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll(
    '.reveal, .reveal-left, .reveal-right, .stat-item, .timeline-item, .project-card'
  ).forEach(el => revealObserver.observe(el));

  /* ----------------------------------------------------------
     COUNTER ANIMATION
     ---------------------------------------------------------- */
  function animateCounter(el, target) {
    const duration = 1800;
    const startTime = performance.now();
    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + '+';
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target + '+';
    }
    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target.querySelector('.stat-num');
      const target = parseInt(el?.dataset.target);
      if (el && !el.dataset.animated) {
        el.dataset.animated = '1';
        animateCounter(el, target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-item').forEach(el => counterObserver.observe(el));

  /* ----------------------------------------------------------
     TIMELINE STAGGER DELAYS
     ---------------------------------------------------------- */
  document.querySelectorAll('.timeline-item').forEach((item, i) => {
    item.style.transitionDelay = `${i * 0.15}s`;
  });

  /* ----------------------------------------------------------
     PARALLAX — HERO GLOW FOLLOWS MOUSE
     ---------------------------------------------------------- */
  const heroGlow = document.querySelector('.hero-glow');
  document.addEventListener('mousemove', e => {
    if (!heroGlow) return;
    const x = (e.clientX / window.innerWidth  - 0.5) * 40;
    const y = (e.clientY / window.innerHeight - 0.5) * 40;
    heroGlow.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
  });

  /* ----------------------------------------------------------
     PARALLAX — HERO TITLE + GRID ON SCROLL
     ---------------------------------------------------------- */
  const heroTitle = document.querySelector('.hero-title');
  const heroBg    = document.querySelector('.hero-grid-bg');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (heroTitle) heroTitle.style.transform = `translateY(${y * 0.15}px)`;
    if (heroBg)    heroBg.style.transform    = `translateY(${y * 0.08}px)`;
  }, { passive: true });

  /* ----------------------------------------------------------
     MOBILE NAV TOGGLE
     ---------------------------------------------------------- */
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('mobile-open');
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('mobile-open');
      });
    });
  }

});
