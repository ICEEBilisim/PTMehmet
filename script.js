/* script.js — Mehmet Çalık PT */
(function () {
  'use strict';

  /* ─── Wait for GSAP ─── */
  function waitForGSAP(cb) {
    if (window.gsap && window.ScrollTrigger) { cb(); }
    else { setTimeout(() => waitForGSAP(cb), 50); }
  }

  /* ─── NAVBAR scroll morph ─── */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Close mobile menu on link click
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  /* ─── Intersection Observer — fade-up elements ─── */
  const fadeEls = document.querySelectorAll('[data-animate="fade-up"]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${i * 80}ms`;
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  fadeEls.forEach(el => observer.observe(el));

  /* ─── Counter animation ─── */
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const duration = 1800;
    const start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 4); // easeOutQuart
      el.textContent = Math.round(ease * target);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const statEls = document.querySelectorAll('.stat-big[data-count]');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statEls.forEach(el => statObserver.observe(el));

  /* ─── Scroll-reveal for sections (generic) ─── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(
    '.service-card, .package-card, .testimonial-card, .credential, .gallery-item, .contact-method'
  ).forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.6s ease ${i % 4 * 0.1}s, transform 0.6s ease ${i % 4 * 0.1}s`;
    revealObserver.observe(el);
  });

  /* ─── GSAP advanced animations ─── */
  waitForGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    /* Hero text entrance */
    gsap.from('.hero-eyebrow, .h1-line, .hero-sub, .hero-ctas', {
      y: 50, opacity: 0, stagger: 0.1, duration: 1.2,
      ease: 'power3.out', delay: 0.2
    });
    gsap.from('.hero-stat', {
      x: 40, opacity: 0, stagger: 0.15, duration: 1,
      ease: 'power3.out', delay: 0.8
    });

    /* About image sticky parallax */
    gsap.to('.about-image-wrap img', {
      scrollTrigger: {
        trigger: '#about',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5
      },
      y: -50
    });

    /* Transformation text left-to-right reveal */
    gsap.from('.transformation-title', {
      scrollTrigger: {
        trigger: '#transformation',
        start: 'top 65%',
      },
      x: -60, opacity: 0, duration: 1.2, ease: 'power3.out'
    });
    gsap.from('.transformation-sub, #transformation .btn', {
      scrollTrigger: {
        trigger: '#transformation',
        start: 'top 55%',
      },
      y: 30, opacity: 0, stagger: 0.15, duration: 1, ease: 'power3.out', delay: 0.3
    });

    /* Section titles */
    gsap.utils.toArray('.section-title').forEach(el => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 80%' },
        y: 40, opacity: 0, duration: 0.9, ease: 'power3.out'
      });
    });

    /* About badges decorating lines */
    gsap.from('.about-deco-line--h', {
      scrollTrigger: { trigger: '#about', start: 'top 70%' },
      scaleX: 0, transformOrigin: 'left', duration: 1.2, ease: 'power3.out', delay: 0.4
    });
    gsap.from('.about-deco-line--v', {
      scrollTrigger: { trigger: '#about', start: 'top 70%' },
      scaleY: 0, transformOrigin: 'top', duration: 1.2, ease: 'power3.out', delay: 0.6
    });
  });

  /* ─── Contact Form ─── */
  const form = document.getElementById('contact-form');
  const successMsg = document.getElementById('form-success');
  const submitBtn = document.getElementById('submit-btn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Basic validation
    const name = form.querySelector('#name').value.trim();
    const email = form.querySelector('#email').value.trim();
    if (!name || !email) {
      form.querySelector(!name ? '#name' : '#email').focus();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Gönderiliyor...</span>';

    // Simulate send (replace with real endpoint)
    await new Promise(r => setTimeout(r, 1200));

    submitBtn.style.display = 'none';
    successMsg.style.display = 'block';
    form.reset();
  });

  /* ─── Smooth scroll for anchor links ─── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const navH = document.getElementById('navbar').offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ─── Gallery items — simple lightbox hint (cursor) ─── */
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.style.cursor = 'zoom-in';
  });

})();
