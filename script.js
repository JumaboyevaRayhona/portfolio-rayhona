/* ===================================================
   OCEAN WAVE PORTFOLIO — Rayhona Jumaboyeva
   JavaScript: Animations, Language Toggle, Navigation
   =================================================== */

// ==================================================
// THEME TOGGLE (Light ↔ Dark) — global scope for onclick
// ==================================================
function toggleTheme() {
  const html = document.documentElement;
  const currentTheme = html.getAttribute('data-theme') || 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';

  html.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);

  // Update button icon
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.textContent = newTheme === 'dark' ? '\u2600\uFE0F' : '\uD83C\uDF19';
  }
}

// Apply saved theme on page load (before IIFE to avoid flash)
(function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  // Set correct icon once DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      const themeBtn = document.getElementById('themeToggle');
      if (themeBtn) {
        themeBtn.textContent = savedTheme === 'dark' ? '\u2600\uFE0F' : '\uD83C\uDF19';
      }
    });
  } else {
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
      themeBtn.textContent = savedTheme === 'dark' ? '\u2600\uFE0F' : '\uD83C\uDF19';
    }
  }
})();

(function () {
  'use strict';

  // ---- DOM Cache ----
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const navbar = $('#navbar');
  const navToggle = $('#navToggle');
  const navMenu = $('#navMenu');
  const langToggle = $('#langToggle');
  const backToTop = $('#backToTop');
  const contactForm = $('#contactForm');
  const formSuccess = $('#formSuccess');

  // ---- State ----
  let currentLang = 'uz'; // default Uzbek

  // ==================================================
  // 1. NAVBAR — scroll effect + mobile toggle
  // ==================================================
  function handleNavbarScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // run on load

  // Mobile menu toggle
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
  });

  // Close mobile menu on link click
  $$('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('open');
    });
  });

  // Close mobile menu on outside click
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
      navToggle.classList.remove('active');
      navMenu.classList.remove('open');
    }
  });

  // ==================================================
  // 2. SMOOTH SCROLL (fallback for browsers without CSS smooth)
  // ==================================================
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = $(targetId);
      if (!target) return;
      e.preventDefault();
      const offsetTop = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    });
  });

  // ==================================================
  // 3. SCROLL ANIMATIONS — IntersectionObserver
  // ==================================================
  const animateElements = $$('.animate-on-scroll');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    animateElements.forEach(el => observer.observe(el));
  } else {
    // Fallback: just show everything
    animateElements.forEach(el => el.classList.add('visible'));
  }

  // ==================================================
  // 4. BACK TO TOP
  // ==================================================
  function handleBackToTop() {
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleBackToTop, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ==================================================
  // 5. LANGUAGE TOGGLE (UZ ↔ EN)
  // ==================================================
  function setLanguage(lang) {
    currentLang = lang;
    const elements = $$('[data-uz][data-en]');
    elements.forEach(el => {
      const text = el.getAttribute(`data-${lang}`);
      if (text) {
        // For inputs / textareas, set placeholder; for others, set textContent
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = text;
        } else {
          el.textContent = text;
        }
      }
    });

    // Update toggle button appearance
    const langLabel = $('.lang-label', langToggle);
    const langFlag = $('.lang-flag', langToggle);
    if (lang === 'uz') {
      langLabel.textContent = 'EN';
      langFlag.textContent = '\uD83C\uDDEC\uD83C\uDDE7'; // GB flag
    } else {
      langLabel.textContent = 'UZ';
      langFlag.textContent = '\uD83C\uDDFA\uD83C\uDDFF'; // UZ flag
    }

    // Update html lang attribute
    document.documentElement.lang = lang === 'uz' ? 'uz' : 'en';
  }

  langToggle.addEventListener('click', () => {
    const newLang = currentLang === 'uz' ? 'en' : 'uz';
    setLanguage(newLang);
  });

  // ==================================================
  // 6. CONTACT FORM (Client-side simulation)
  // ==================================================
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = $('.btn-submit', contactForm);
      const btnText = $('.btn-text', submitBtn);
      const btnLoader = $('.btn-loader', submitBtn);

      // Show loading
      btnText.hidden = true;
      btnLoader.hidden = false;
      submitBtn.disabled = true;

      // Simulate send (replace with real endpoint for production)
      setTimeout(() => {
        btnText.hidden = false;
        btnLoader.hidden = true;
        submitBtn.disabled = false;
        formSuccess.hidden = false;
        contactForm.reset();

        // Hide success after 4s
        setTimeout(() => {
          formSuccess.hidden = true;
        }, 4000);
      }, 1500);
    });
  }

  // ==================================================
  // 7. ACTIVE NAV LINK HIGHLIGHTING
  // ==================================================
  const sections = $$('section[id]');
  const navLinks = $$('.nav-link');

  function highlightActiveSection() {
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightActiveSection, { passive: true });

  // ==================================================
  // 8. SKILL TAG WAVE ANIMATION ON SCROLL
  // ==================================================
  const skillTags = $$('.skill-tag');

  if ('IntersectionObserver' in window && skillTags.length > 0) {
    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Trigger staggered wave animation
            skillTags.forEach((tag, i) => {
              tag.style.animationDelay = `${i * 0.08}s`;
              tag.style.animationPlayState = 'running';
            });
            skillObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    // Observe the skill grid container
    const skillGrid = $('.skills-wave-grid');
    if (skillGrid) {
      skillObserver.observe(skillGrid);
    }
  }

  // ==================================================
  // 9. PARALLAX-LIKE FLOAT ON HERO CIRCLES
  // ==================================================
  let ticking = false;

  function handleParallax() {
    if (ticking) return;
    ticking = true;

    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      const circles = $$('.hero-circle');
      circles.forEach((circle, i) => {
        const speed = 0.03 + i * 0.015;
        circle.style.transform = `translateY(${scrollY * speed}px)`;
      });
      ticking = false;
    });
  }

  window.addEventListener('scroll', handleParallax, { passive: true });

  // ==================================================
  // INIT
  // ==================================================
  // Set default language on load
  setLanguage('uz');

})();
