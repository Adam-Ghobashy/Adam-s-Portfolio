/* ============================================================
   PORTFOLIO V2 — BRAND NEW DAY PIXEL SUIT DARK
   Vanilla JS:
   1. Combined Hero Canvas (Reactive Pixel Web + Night Skyline + Red Swing Streak)
   2. Firmware Boot-Up Readout Sequence
   3. Live Gantt Chart & Elevator FSM Card Visualizers
   4. Show More Archive Toggle & Native <dialog> Lightbox Gallery
   5. Hardened Image Fallbacks, Mobile Nav, Contact Validation
   ============================================================ */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ============================================================
     1. PROJECT MEDIA GALLERIES (for native <dialog> lightbox)
     ============================================================ */
  const GALLERIES = {
    planova: {
      title: 'PLANOVA — QT 6.8 EVENT-SOURCED TEAM PLANNER',
      slides: [
        {
          src: 'https://raw.githubusercontent.com/Adam-Ghobashy/planova/main/docs/screenshots/overview-dark.png',
          caption: 'Overview (Dark Mode) — Project health, velocity, and task breakdown.'
        },
        {
          src: 'https://raw.githubusercontent.com/Adam-Ghobashy/planova/main/docs/screenshots/phase-board-dark.png',
          caption: 'Phase Board (Dark Mode) — Milestone columns and task status flow.'
        },
        {
          src: 'https://raw.githubusercontent.com/Adam-Ghobashy/planova/main/docs/screenshots/team-skills.png',
          caption: 'Team & Skills Matrix — Authored by Adam across 5 merged PRs.'
        },
        {
          src: 'https://raw.githubusercontent.com/Adam-Ghobashy/planova/main/docs/screenshots/github.png',
          caption: 'Simulated Git Integration — Branch, PR, and commit tracking.'
        },
        {
          src: 'https://raw.githubusercontent.com/Adam-Ghobashy/planova/main/docs/screenshots/setup-wizard.png',
          caption: 'Setup Wizard — Guided project bootstrap and team configuration.'
        },
        {
          src: 'planova logo.png',
          caption: 'Planova Brand Mark.'
        }
      ]
    },
    bmo: {
      title: 'BMO AI VOICE ASSISTANT — ESP32-S3 HARDWARE',
      slides: [
        {
          src: 'assets/projects/bmo_photo.png',
          caption: 'Physical ESP32-S3 prototype with glowing SH1106 OLED face, INMP441 mic, and MAX98357A speaker amp.'
        }
      ]
    },
    hospital: {
      title: 'HOSPITAL SYSTEM — C++17 & QT 6',
      slides: [
        {
          src: 'assets/projects/Dashboard.png',
          caption: 'Main Dashboard — Live counts for patients, appointments, revenue, and on-duty doctors.'
        },
        {
          src: 'assets/projects/appointments.png',
          caption: 'Appointments Queue — Hand-written queue-based conflict detection.'
        },
        {
          src: 'assets/projects/patients.png',
          caption: 'Patient Records Module — Custom linked-list records management.'
        },
        {
          src: 'https://raw.githubusercontent.com/Adam-Ghobashy/Hospital_System/main/screenshots/financial.png',
          caption: 'Multi-Tier Insurance Billing — Supports AXA, MetLife, and Allianz.'
        },
        {
          src: 'https://raw.githubusercontent.com/Adam-Ghobashy/Hospital_System/main/screenshots/schedule.png',
          caption: 'Doctors Schedule — Clinic and shift assignments.'
        }
      ]
    },
    'voice-changer': {
      title: 'ESP32 VOICE CHANGER — OFFLINE I2S DSP',
      slides: [
        {
          src: 'https://raw.githubusercontent.com/Adam-Ghobashy/Voice-Changer-/main/docs/media/simulation.png',
          caption: 'Interactive Browser Simulation — Wiring diagram, ST7789 TFT waveform, pitch Hz readout, and 4-button controls.'
        },
        {
          src: 'https://raw.githubusercontent.com/Adam-Ghobashy/Voice-Changer-/main/docs/media/banner.png',
          caption: 'ESP32 Offline Voice Changer — Chipmunk (1.6x), Monster (0.65x), and Robot (50 Hz ring-mod) modes.'
        }
      ]
    },
    'smart-home': {
      title: 'SMART HOME LIGHTING SYSTEM',
      slides: [
        {
          src: 'https://raw.githubusercontent.com/Adam-Ghobashy/Smart-Lighting-System-Manger/main/docs/Photos/s4%20app.jpg',
          caption: 'VB.NET desktop override & power telemetry GUI paired with LDR + ultrasonic sensor fusion.'
        }
      ]
    },
    doomchill: {
      title: 'DOOMCHILL — MOOD-FIRST MUSIC DISCOVERY',
      slides: [
        {
          src: 'DOOMCHILL_logo.png',
          caption: 'DoomChill emblem — Dark-themed mood-based music discovery web app.'
        }
      ]
    }
  };

  /* ============================================================
     2. COMBINED HERO LIVE PIXEL CANVAS
        - Reactive pixel spider-web anchored to top-right
        - Pixel night city skyline with flickering lit windows
        - Periodic Brand New Day red swing arc across the sky
        - Auto-pauses off-screen or when FX is toggled OFF
     ============================================================ */
  function initHeroCanvas() {
    const canvas = document.getElementById('hero-canvas');
    const hero = document.getElementById('about');
    const fxBtn = document.getElementById('fx-toggle');
    if (!canvas || !hero) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animId = null;
    let isVisible = true;
    let fxEnabled = !prefersReducedMotion;
    let pointer = { x: -999, y: -999, active: false };
    let buildings = [];
    let pulses = [];
    let swing = { active: false, progress: 0, cooldown: 140 };
    let frameCount = 0;

    function buildSkyline() {
      buildings = [];
      const px = 8; // crisp 8px pixel grid unit
      let x = 0;
      let seed = 1337;
      function rand() {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      }
      while (x < width + 80) {
        const bw = (Math.floor(rand() * 5) + 7) * px;
        const bh = (Math.floor(rand() * 11) + 7) * px;
        const windows = [];
        for (let wy = 14; wy < bh - 16; wy += 16) {
          for (let wx = 10; wx < bw - 12; wx += 16) {
            const roll = rand();
            if (roll > 0.56) {
              windows.push({
                x: wx,
                y: wy,
                color: roll > 0.92 ? '#E11D2E' : roll > 0.74 ? '#60A5FA' : '#FBBF24',
                on: rand() > 0.25,
                flickerPhase: Math.floor(rand() * 400)
              });
            }
          }
        }
        buildings.push({ x, w: bw, h: bh, windows });
        x += bw;
      }
    }

    function initPulses() {
      pulses = [
        { strand: 0, t: 0.1, speed: 0.0055 },
        { strand: 2, t: 0.45, speed: 0.0045 },
        { strand: 4, t: 0.75, speed: 0.006 }
      ];
    }

    function resize() {
      const rect = hero.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(420, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildSkyline();
      draw(false);
    }

    // Draw a crisp stepped pixel line (Bresenham-style blocky segments)
    function drawPixelWeb(animate) {
      const originX = width - 36;
      const originY = 18;
      const strandCount = width < 680 ? 5 : 7;
      const maxLen = Math.min(width * 0.72, 860);
      const angles = [];
      for (let i = 0; i < strandCount; i++) {
        // Fan from ~178 deg (left) down to ~96 deg (bottom-right)
        const frac = i / (strandCount - 1);
        angles.push(Math.PI * (0.98 - frac * 0.46));
      }

      // Compute anchor endpoints with subtle spring pull toward pointer
      const endpoints = angles.map(function (ang) {
        let ex = originX + Math.cos(ang) * maxLen;
        let ey = originY + Math.sin(ang) * maxLen;
        let mx = (originX + ex) * 0.5;
        let my = (originY + ey) * 0.5;
        if (pointer.active && fxEnabled) {
          const dx = pointer.x - mx;
          const dy = pointer.y - my;
          const dist = Math.hypot(dx, dy);
          if (dist < 260) {
            const pull = (1 - dist / 260) * 34;
            mx += (dx / (dist || 1)) * pull;
            my += (dy / (dist || 1)) * pull;
          }
        }
        return { ex, ey, mx, my };
      });

      // Radial strands
      ctx.strokeStyle = 'rgba(30, 46, 77, 0.78)';
      ctx.lineWidth = 2;
      endpoints.forEach(function (ep) {
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.quadraticCurveTo(ep.mx, ep.my, ep.ex, ep.ey);
        ctx.stroke();
      });

      // Concentric web rings
      const rings = [0.22, 0.44, 0.68, 0.9];
      ctx.strokeStyle = 'rgba(30, 46, 77, 0.55)';
      ctx.lineWidth = 1.5;
      rings.forEach(function (r) {
        ctx.beginPath();
        endpoints.forEach(function (ep, idx) {
          // Point on quadratic Bezier at parameter r
          const inv = 1 - r;
          const px = inv * inv * originX + 2 * inv * r * ep.mx + r * r * ep.ex;
          const py = inv * inv * originY + 2 * inv * r * ep.my + r * r * ep.ey;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
      });

      // Red pixel pulses traveling down strands
      pulses.forEach(function (p) {
        if (animate) {
          p.t += p.speed;
          if (p.t > 1) {
            p.t = 0;
            p.strand = (p.strand + 1) % endpoints.length;
          }
        }
        const ep = endpoints[p.strand % endpoints.length];
        if (!ep) return;
        const r = p.t;
        const inv = 1 - r;
        const px = Math.round((inv * inv * originX + 2 * inv * r * ep.mx + r * r * ep.ex) / 4) * 4;
        const py = Math.round((inv * inv * originY + 2 * inv * r * ep.my + r * r * ep.ey) / 4) * 4;
        ctx.fillStyle = '#E11D2E';
        ctx.fillRect(px - 3, py - 3, 6, 6);
        ctx.fillStyle = 'rgba(225, 29, 46, 0.35)';
        ctx.fillRect(px - 6, py - 6, 12, 12);
      });
    }

    function drawSwingArc(animate) {
      if (animate) {
        if (!swing.active) {
          swing.cooldown -= 1;
          if (swing.cooldown <= 0) {
            swing.active = true;
            swing.progress = 0;
          }
        } else {
          swing.progress += 0.016;
          if (swing.progress >= 1.15) {
            swing.active = false;
            swing.cooldown = 260;
          }
        }
      }

      if (!swing.active) return;

      const startX = width * 0.06;
      const endX = width * 0.68;
      const baseY = height - 140;
      const trailLen = 14;

      for (let i = 0; i < trailLen; i++) {
        const t = swing.progress - i * 0.018;
        if (t < 0 || t > 1) continue;
        const x = startX + (endX - startX) * t;
        const y = baseY - Math.sin(t * Math.PI) * 95;
        const sx = Math.round(x / 6) * 6;
        const sy = Math.round(y / 6) * 6;
        const alpha = Math.max(0, 1 - i / trailLen) * 0.85;
        ctx.fillStyle = i === 0 ? '#F4F7FB' : 'rgba(225, 29, 46, ' + alpha.toFixed(2) + ')';
        const size = i === 0 ? 6 : 5;
        ctx.fillRect(sx, sy, size, size);
      }
    }

    function drawSkyline(animate) {
      buildings.forEach(function (b) {
        const top = height - b.h;
        ctx.fillStyle = '#0A101E';
        ctx.fillRect(b.x, top, b.w, b.h);
        ctx.strokeStyle = '#182642';
        ctx.lineWidth = 2;
        ctx.strokeRect(b.x + 1, top + 1, b.w - 2, b.h);

        b.windows.forEach(function (w) {
          if (animate && (frameCount + w.flickerPhase) % 240 === 0) {
            w.on = !w.on;
          }
          if (!w.on) return;
          ctx.fillStyle = w.color;
          ctx.globalAlpha = w.color === '#E11D2E' ? 0.85 : 0.52;
          ctx.fillRect(b.x + w.x, top + w.y, 6, 6);
          ctx.globalAlpha = 1;
        });
      });
    }

    function draw(animate) {
      ctx.clearRect(0, 0, width, height);
      drawPixelWeb(animate);
      drawSwingArc(animate);
      drawSkyline(animate);
    }

    function loop() {
      if (!fxEnabled || !isVisible || document.hidden) {
        animId = null;
        return;
      }
      frameCount += 1;
      draw(true);
      animId = window.requestAnimationFrame(loop);
    }

    function startLoop() {
      if (fxEnabled && isVisible && !document.hidden && !animId) {
        animId = window.requestAnimationFrame(loop);
      }
    }

    function updateFxButton() {
      if (!fxBtn) return;
      fxBtn.textContent = fxEnabled ? 'FX: ON' : 'FX: OFF';
      fxBtn.setAttribute('aria-pressed', String(fxEnabled));
    }

    if (fxBtn) {
      updateFxButton();
      fxBtn.addEventListener('click', function () {
        fxEnabled = !fxEnabled;
        updateFxButton();
        if (fxEnabled) {
          startLoop();
        } else {
          if (animId) window.cancelAnimationFrame(animId);
          animId = null;
          draw(false);
        }
      });
    }

    hero.addEventListener('pointermove', function (e) {
      const rect = hero.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    });

    hero.addEventListener('pointerleave', function () {
      pointer.active = false;
    });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(function (entries) {
        isVisible = entries[0].isIntersecting;
        if (isVisible) startLoop();
      }, { threshold: 0.05 });
      observer.observe(hero);
    }

    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) startLoop();
    });

    window.addEventListener('resize', resize);
    initPulses();
    resize();
    startLoop();
  }

  /* ============================================================
     3. FIRMWARE BOOT-UP READOUT (ONE ORCHESTRATED LOAD MOMENT)
     ============================================================ */
  function initBootReadout() {
    const el = document.getElementById('boot-readout');
    if (!el || prefersReducedMotion) return;

    const finalStr = el.textContent;
    const steps = [
      'SYS://INIT_ESP32_BUS...',
      'SYS://MOUNT_QT6_GUI...',
      'SYS://SYNC_WEB_MATRIX...',
      finalStr
    ];

    let idx = 0;
    const timer = window.setInterval(function () {
      el.textContent = steps[idx];
      idx += 1;
      if (idx >= steps.length) {
        window.clearInterval(timer);
      }
    }, 180);
  }

  /* ============================================================
     4. LIVE CARD VISUALIZERS (CPU GANTT + ELEVATOR FSM)
     ============================================================ */
  function initCardVisualizers() {
    // A. CPU Scheduling Simulator animated playhead & speed switcher
    const playhead = document.getElementById('gantt-playhead');
    const tickEl = document.getElementById('gantt-tick');
    const speedBtn = document.getElementById('gantt-speed-btn');

    if (playhead && tickEl) {
      const speeds = [0.5, 1, 2, 4];
      let speedIdx = 1;
      let progress = 0;

      if (speedBtn) {
        speedBtn.addEventListener('click', function () {
          speedIdx = (speedIdx + 1) % speeds.length;
          speedBtn.textContent = 'SPEED: ' + speeds[speedIdx] + 'X';
        });
      }

      if (!prefersReducedMotion) {
        window.setInterval(function () {
          if (document.hidden) return;
          progress = (progress + 1.4 * speeds[speedIdx]) % 100;
          playhead.style.left = 'calc(38px + (100% - 42px) * ' + (progress / 100).toFixed(3) + ')';
          const ms = String(Math.floor(progress * 0.24)).padStart(2, '0');
          tickEl.textContent = 'T = ' + ms + 'ms';
        }, 80);
      }
    }

    // B. Microcontroller Elevator 3-floor FSM cycle
    const car = document.getElementById('elevator-car');
    const floorSpans = document.querySelectorAll('#elevator-viz [data-floor]');
    if (car && floorSpans.length && !prefersReducedMotion) {
      const positions = [
        { floor: '1', top: '70%' },
        { floor: '2', top: '38%' },
        { floor: '3', top: '6%' },
        { floor: '2', top: '38%' }
      ];
      let step = 1;
      window.setInterval(function () {
        if (document.hidden) return;
        step = (step + 1) % positions.length;
        const current = positions[step];
        car.style.top = current.top;
        floorSpans.forEach(function (sp) {
          sp.classList.toggle('is-active', sp.getAttribute('data-floor') === current.floor);
        });
      }, 2200);
    }
  }

  /* ============================================================
     5. SHOW MORE ARCHIVE TOGGLE
     ============================================================ */
  function initShowMoreArchive() {
    const btn = document.getElementById('show-more-btn');
    const grid = document.getElementById('archive-projects');
    const label = document.getElementById('show-more-label');
    const caret = document.getElementById('show-more-caret');
    if (!btn || !grid) return;

    btn.addEventListener('click', function () {
      const willExpand = grid.hidden;
      grid.hidden = !willExpand;
      btn.setAttribute('aria-expanded', String(willExpand));
      if (label) {
        label.textContent = willExpand
          ? '− HIDE ARCHIVE BUILDS (6 PROJECTS)'
          : '+ SHOW MORE BUILDS (6 MORE IN ARCHIVE)';
      }
      if (caret) {
        caret.textContent = willExpand ? 'COLLAPSE ▲' : 'EXPAND ▼';
      }
    });
  }

  /* ============================================================
     6. NATIVE <dialog> MEDIA LIGHTBOX GALLERY
     ============================================================ */
  function initLightbox() {
    const dialog = document.getElementById('media-lightbox');
    const imgEl = document.getElementById('lightbox-img');
    const titleEl = document.getElementById('lightbox-title');
    const counterEl = document.getElementById('lightbox-counter');
    const captionEl = document.getElementById('lightbox-caption');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    if (!dialog || !imgEl) return;

    let currentGallery = null;
    let currentIndex = 0;

    function renderSlide() {
      if (!currentGallery) return;
      const slides = currentGallery.slides;
      const slide = slides[currentIndex];
      titleEl.textContent = currentGallery.title;
      counterEl.textContent = (currentIndex + 1) + ' / ' + slides.length;
      imgEl.src = slide.src;
      imgEl.alt = slide.caption;
      captionEl.textContent = slide.caption;

      const multi = slides.length > 1;
      prevBtn.hidden = !multi;
      nextBtn.hidden = !multi;
    }

    function openGallery(id) {
      const g = GALLERIES[id];
      if (!g || !g.slides.length) return;
      currentGallery = g;
      currentIndex = 0;
      renderSlide();
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    }

    function stepSlide(delta) {
      if (!currentGallery || currentGallery.slides.length < 2) return;
      const len = currentGallery.slides.length;
      currentIndex = (currentIndex + delta + len) % len;
      renderSlide();
    }

    document.querySelectorAll('[data-gallery-open]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        openGallery(trigger.getAttribute('data-gallery-open'));
      });
    });

    closeBtn.addEventListener('click', function () {
      dialog.close();
    });

    prevBtn.addEventListener('click', function () {
      stepSlide(-1);
    });

    nextBtn.addEventListener('click', function () {
      stepSlide(1);
    });

    // Click outside frame closes dialog (light dismiss)
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) dialog.close();
    });

    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') stepSlide(1);
      if (e.key === 'ArrowLeft') stepSlide(-1);
    });
  }

  /* ============================================================
     7. HARDENED IMAGE FALLBACKS (SECONDARY SRC -> CLEAN BLOCK)
     ============================================================ */
  function initImageGuards() {
    document.querySelectorAll('.media-guard img').forEach(function (img) {
      function handleFailure() {
        const fallbackSrc = img.getAttribute('data-fallback-src');
        if (fallbackSrc && !img.dataset.triedFallback) {
          img.dataset.triedFallback = '1';
          img.src = fallbackSrc;
          return;
        }
        const guard = img.closest('.media-guard');
        if (guard) guard.classList.add('is-broken');
      }

      img.addEventListener('error', handleFailure);
      if (img.complete && img.naturalWidth === 0) {
        handleFailure();
      }
    });
  }

  /* ============================================================
     8. MOBILE DRAWER & ACTIVE NAV LINK HIGHLIGHT
     ============================================================ */
  function initNavigation() {
    const btn = document.getElementById('hamburger-btn');
    const drawer = document.getElementById('mobile-menu');
    if (btn && drawer) {
      btn.addEventListener('click', function () {
        const isOpen = !drawer.hidden;
        drawer.hidden = isOpen;
        btn.setAttribute('aria-expanded', String(!isOpen));
      });

      drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          drawer.hidden = true;
          btn.setAttribute('aria-expanded', 'false');
        });
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !drawer.hidden) {
          drawer.hidden = true;
          btn.setAttribute('aria-expanded', 'false');
          btn.focus();
        }
      });
    }

    // Highlight active section in desktop nav
    const navLinks = document.querySelectorAll('.navbar__link');
    const sections = document.querySelectorAll('main section[id]');
    if ('IntersectionObserver' in window && navLinks.length && sections.length) {
      const obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach(function (a) {
            a.classList.toggle('is-active', a.getAttribute('href') === '#' + id);
          });
        });
      }, { rootMargin: '-35% 0px -55% 0px' });

      sections.forEach(function (s) { obs.observe(s); });
    }
  }

  /* ============================================================
     9. CONTACT FORM VALIDATION (CLIENT-SIDE)
     ============================================================ */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const nameField = document.getElementById('contact-name');
    const emailField = document.getElementById('contact-email');
    const msgField = document.getElementById('contact-message');
    const successBox = document.getElementById('form-success');

    function setError(input, errId, msg) {
      const errEl = document.getElementById(errId);
      if (errEl) errEl.textContent = msg;
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    }

    function isValidEmail(val) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    }

    [
      [nameField, 'error-name'],
      [emailField, 'error-email'],
      [msgField, 'error-message']
    ].forEach(function (pair) {
      pair[0].addEventListener('input', function () {
        setError(pair[0], pair[1], '');
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;

      if (!nameField.value.trim()) {
        setError(nameField, 'error-name', 'Enter your name.');
        valid = false;
      }

      const emailVal = emailField.value.trim();
      if (!emailVal) {
        setError(emailField, 'error-email', 'Enter your email address.');
        valid = false;
      } else if (!isValidEmail(emailVal)) {
        setError(emailField, 'error-email', 'Enter a valid email address.');
        valid = false;
      }

      if (!msgField.value.trim()) {
        setError(msgField, 'error-message', 'Write a short message.');
        valid = false;
      }

      if (!valid) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // TODO: connect to a form backend (e.g. Formspree / EmailJS) or mailto:
      form.reset();
      if (successBox) {
        successBox.hidden = false;
        successBox.focus({ preventScroll: true });
      }
    });
  }

  /* ============================================================
     INIT
     ============================================================ */
  document.addEventListener('DOMContentLoaded', function () {
    initHeroCanvas();
    initBootReadout();
    initCardVisualizers();
    initShowMoreArchive();
    initLightbox();
    initImageGuards();
    initNavigation();
    initContactForm();
  });
})();
