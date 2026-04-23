/* ============================================================
   MR. TONY BISTRO — main.js
   Descripción: Todas las interacciones JS de la página
   ============================================================ */

/* ========== 1. LOADER ========== */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;

  // Espera a que termine la barra de progreso (~1.8s) y oculta
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    // Arrancar animaciones AOS después del loader
    initAOS();
    animateCounters();
  }, 2000);

  // Bloquear scroll durante loader
  document.body.style.overflow = 'hidden';
});


/* ========== 2. CURSOR PERSONALIZADO ========== */
(function initCursor() {
  const cursor    = document.getElementById('cursor');
  const cursorDot = document.getElementById('cursorDot');
  if (!cursor || !cursorDot) return;

  // Solo activo en desktop
  if (window.innerWidth <= 768) return;

  let mouseX = 0, mouseY = 0;
  let dotX   = 0, dotY   = 0;
  let curX   = 0, curY   = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top  = mouseY + 'px';
  });

  // El cursor grande sigue suavemente
  function animateCursor() {
    curX += (mouseX - curX) * 0.12;
    curY += (mouseY - curY) * 0.12;
    cursor.style.left = curX + 'px';
    cursor.style.top  = curY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Efecto hover en elementos interactivos
  const hoverTargets = document.querySelectorAll('a, button, .tab-btn, .menu-card, .salsa-card, .especial-card, .valor-card');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });
})();


/* ========== 3. NAVBAR — scroll effect ========== */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const current = window.scrollY;

    // Añadir clase scrolled
    if (current > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = current;
  }, { passive: true });
})();


/* ========== 4. MOBILE MENU ========== */
(function initMobileMenu() {
  const hamburger      = document.getElementById('hamburger');
  const mobileOverlay  = document.getElementById('mobileOverlay');
  const mobileClose    = document.getElementById('mobileClose');
  const mobileLinks    = document.querySelectorAll('.mobile-link');

  if (!hamburger || !mobileOverlay) return;

  function open() {
    mobileOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    // Animar líneas hamburguesa
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
  }

  function close() {
    mobileOverlay.classList.remove('open');
    document.body.style.overflow = '';
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }

  hamburger.addEventListener('click', open);
  mobileClose.addEventListener('click', close);
  mobileLinks.forEach(link => link.addEventListener('click', close));

  // Cerrar con Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
})();


/* ========== 5. MENU TABS ========== */
(function initMenuTabs() {
  const tabs   = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.menu-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      // Actualizar botones
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Mostrar panel correcto con animación
      panels.forEach(panel => {
        if (panel.id === 'tab-' + target) {
          panel.style.opacity = '0';
          panel.style.transform = 'translateY(12px)';
          panel.classList.add('active');
          requestAnimationFrame(() => {
            panel.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            panel.style.opacity    = '1';
            panel.style.transform  = 'translateY(0)';
          });
          // Re-trigger AOS en las nuevas cards
          setTimeout(() => {
            panel.querySelectorAll('[data-aos]').forEach(el => {
              el.classList.add('aos-animate');
            });
          }, 100);
        } else {
          panel.classList.remove('active');
          panel.style.transition = '';
        }
      });
    });
  });
})();


/* ========== 6. ANIMATE ON SCROLL (AOS) ========== */
function initAOS() {
  const elements = document.querySelectorAll('[data-aos]');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el    = entry.target;
        const delay = el.dataset.aosDelay ? parseInt(el.dataset.aosDelay) : 0;

        setTimeout(() => {
          el.classList.add('aos-animate');
        }, delay);

        observer.unobserve(el);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}


/* ========== 7. CONTADORES ANIMADOS (hero stats) ========== */
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.count);
      const duration = 1200;
      const step   = Math.ceil(duration / target);
      let current  = 0;

      const timer = setInterval(() => {
        current++;
        el.textContent = current;
        if (current >= target) {
          el.textContent = target;
          clearInterval(timer);
        }
      }, step);

      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}


/* ========== 8. SCROLL TO TOP ========== */
(function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


/* ========== 9. SMOOTH ACTIVE NAV LINK ========== */
(function initActiveNavLinks() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + id) {
            link.style.color = 'var(--gold)';
          }
        });
      }
    });
  }, {
    rootMargin: '-40% 0px -55% 0px',
    threshold: 0
  });

  sections.forEach(section => observer.observe(section));
})();


/* ========== 10. WHATSAPP FLOAT — aparecer al scrollear ========== */
(function initWaFloat() {
  const wa = document.getElementById('waFloat');
  if (!wa) return;

  // Mostrar después de 2 segundos
  setTimeout(() => {
    wa.style.opacity    = '1';
    wa.style.transform  = 'scale(1)';
  }, 2500);

  wa.style.opacity   = '0';
  wa.style.transform = 'scale(0.5)';
  wa.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
})();


/* ========== 11. PARALLAX HERO ORBS ========== */
(function initParallax() {
  const orbs = document.querySelectorAll('.hero-orb');
  if (!orbs.length) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    orbs.forEach((orb, i) => {
      const speed = (i + 1) * 0.08;
      orb.style.transform = `translateY(${scrollY * speed}px)`;
    });
  }, { passive: true });
})();


/* ========== 12. GALERÍA — efecto click ========== */
(function initGaleria() {
  const cards = document.querySelectorAll('.gal-card');
  cards.forEach(card => {
    card.addEventListener('click', () => {
      // Mini bounce effect
      card.style.transform = 'scale(0.96)';
      setTimeout(() => {
        card.style.transform = '';
      }, 150);
    });
  });
})();


/* ========== 13. MENU CARD — ripple effect ========== */
(function initRipple() {
  const cards = document.querySelectorAll('.menu-card');

  cards.forEach(card => {
    card.addEventListener('click', function(e) {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute;
        width: 4px; height: 4px;
        left: ${x}px; top: ${y}px;
        background: rgba(232,185,35,0.4);
        border-radius: 50%;
        transform: translate(-50%, -50%) scale(0);
        animation: rippleEffect 0.5s ease forwards;
        pointer-events: none;
        z-index: 0;
      `;

      card.style.position = 'relative';
      card.appendChild(ripple);

      setTimeout(() => ripple.remove(), 500);
    });
  });

  // Añadir keyframe dinámicamente
  if (!document.getElementById('ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = `
      @keyframes rippleEffect {
        to { transform: translate(-50%,-50%) scale(80); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
})();


/* ========== 14. PROMO BANNER — pausa en hover ========== */
(function initPromoBanner() {
  const track = document.querySelector('.promo-track');
  if (!track) return;

  const banner = document.querySelector('.promo-banner');
  if (!banner) return;

  banner.addEventListener('mouseenter', () => {
    track.style.animationPlayState = 'paused';
  });
  banner.addEventListener('mouseleave', () => {
    track.style.animationPlayState = 'running';
  });
})();


/* ========== 15. SALSAS — heat level tooltip ========== */
(function initSalsaCards() {
  const cards = document.querySelectorAll('.salsa-card');
  const heatLabels = ['Sin picante', 'Suave', 'Medio', 'Picante', 'Muy picante', '💀 Extremo'];

  cards.forEach(card => {
    const dots = card.querySelectorAll('.heat-dot.active');
    const level = dots.length;
    card.setAttribute('title', `Picor: ${heatLabels[level] || 'Desconocido'}`);
  });
})();


/* ========== 16. ACTIVE SECTION HIGHLIGHT ========== */
(function initSectionHighlight() {
  // Añadir indicador de progreso de lectura
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed;
    top: 0; left: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--gold), var(--green));
    z-index: 9999;
    width: 0%;
    transition: width 0.1s linear;
    pointer-events: none;
  `;
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const total    = document.body.scrollHeight - window.innerHeight;
    const current  = window.scrollY;
    const progress = (current / total) * 100;
    progressBar.style.width = progress + '%';
  }, { passive: true });
})();


/* ========== 17. HORARIO CARD — día de hoy ========== */
(function highlightToday() {
  const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const today = days[new Date().getDay()];

  const diaElements = document.querySelectorAll('.dia');
  diaElements.forEach(el => {
    if (el.textContent.trim() === today) {
      el.parentElement.style.background = 'rgba(232,185,35,0.1)';
      el.parentElement.style.borderRadius = '8px';
      el.parentElement.style.padding = '12px 8px';
      el.style.color = 'var(--gold)';
      el.style.fontWeight = '900';
    }
  });
})();


/* ========== 18. CONSOLE EASTER EGG ========== */
console.log('%c👑 MR. TONY BISTRO', 'font-size:2rem; font-weight:bold; color:#E8B923;');
console.log('%c¡Las hamburguesas más sabrosas de Aguascalientes!', 'font-size:1rem; color:#2A7A3B;');
console.log('%c📲 Pide tu orden: wa.me/524492908767', 'font-size:0.9rem; color:#888;');
