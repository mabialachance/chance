/* ─────────────────────────────────────────────
   main.js — Portfolio interactivity
───────────────────────────────────────────── */

/* ── 1. NAV: add .scrolled class on scroll ── */
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

/* ── 1b. MOBILE MENU toggle ── */
const navToggle = document.querySelector('.nav-toggle');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('ul a').forEach((a) =>
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    })
  );
}

/* ── 2. ACTIVE NAV LINK on scroll ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a');

const observerNav = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.remove('active'));
        const active = document.querySelector(`nav a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach((s) => observerNav.observe(s));

/* ── 3. SCROLL REVEAL for section content ── */
const revealTargets = document.querySelectorAll(
  '.skill-card, .project-card, .timeline-item, .stat, .about-text p'
);

revealTargets.forEach((el) => el.classList.add('reveal'));

const observerReveal = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // stagger each card slightly
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, (i % 4) * 80);
        observerReveal.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealTargets.forEach((el) => observerReveal.observe(el));

/* ── 4. TERMINAL TYPEWRITER effect ── */
const terminalLines = [
  { type: 'cmd',  text: 'kubectl get nodes -o wide' },
  { type: 'out',  text: 'NAME            STATUS   AGE' },
  { type: 'out',  text: 'node-01         Ready    42d' },
  { type: 'out',  text: 'node-02         Ready    42d' },
  { type: 'out',  text: 'node-03         Ready    41d' },
  { type: 'blank' },
  { type: 'cmd',  text: 'terraform plan' },
  { type: 'out',  text: '\u2714 Plan: 12 to add, 3 to change, 0 to destroy.' },
  { type: 'blank' },
  { type: 'cmd',  text: 'aws sts get-caller-identity' },
  { type: 'out',  text: '"Account": "123456789012"' },
  { type: 'out',  text: '"Arn": "arn:aws:iam::123456789012:user/chance"' },
];

const terminalBody = document.querySelector('.terminal-body');

function buildTerminal() {
  if (!terminalBody) return;
  terminalBody.innerHTML = '';

  let delay = 200;

  terminalLines.forEach((line) => {
    if (line.type === 'blank') {
      delay += 120;
      setTimeout(() => {
        terminalBody.appendChild(document.createElement('br'));
      }, delay);
      return;
    }

    if (line.type === 'cmd') {
      delay += 300;
      setTimeout(() => {
        const row = document.createElement('div');
        row.className = 't-line';

        const prompt = document.createElement('span');
        prompt.className = 't-prompt';
        prompt.textContent = '❯';

        const cmd = document.createElement('span');
        cmd.className = 't-cmd';
        row.appendChild(prompt);
        row.appendChild(cmd);
        terminalBody.appendChild(row);

        // cursor blink at end of command
        let i = 0;
        const typeInterval = setInterval(() => {
          cmd.textContent += line.text[i++];
          if (i >= line.text.length) clearInterval(typeInterval);
        }, 40);
      }, delay);

      delay += line.text.length * 40 + 100;
    }

    if (line.type === 'out') {
      delay += 80;
      setTimeout(() => {
        const out = document.createElement('div');
        out.className = 't-out';
        // colour-code known patterns
        let html = line.text
          .replace(/"([^"]+)"/g, '<span class="t-val">"$1"</span>')
          .replace(/\bReady\b/g, '<span class="t-success">Ready</span>')
          .replace(/✔/g, '<span class="t-success">✔</span>');
        out.innerHTML = html;
        terminalBody.appendChild(out);
      }, delay);
    }
  });

  // final blinking cursor line
  delay += 200;
  setTimeout(() => {
    const row = document.createElement('div');
    row.className = 't-line';
    const prompt = document.createElement('span');
    prompt.className = 't-prompt';
    prompt.textContent = '❯';
    const cursor = document.createElement('span');
    cursor.className = 't-cursor';
    row.appendChild(prompt);
    row.appendChild(cursor);
    terminalBody.appendChild(row);
  }, delay);
}

// Replay terminal when hero is in view
const heroObserver = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) buildTerminal();
  },
  { threshold: 0.3 }
);

const hero = document.querySelector('#hero');
if (hero) heroObserver.observe(hero);

/* ── 4b. BUSINESS as a separate page ── */
function enterBusiness(scrollTop) {
  document.body.classList.add('view-business');
  navLinks.forEach((l) => l.classList.remove('active'));
  const b = document.querySelector('nav a[href="#business"]');
  if (b) b.classList.add('active');
  if (scrollTop) window.scrollTo(0, 0);
}
function showMainView() {
  document.body.classList.remove('view-business');
}

/* ── 5. SMOOTH ANCHOR SCROLL + view switching ── */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    const target = href.length > 1 ? document.querySelector(href) : null;
    const toBusiness = href === '#business' || (target && target.closest('#business'));
    if (toBusiness) {
      e.preventDefault();
      if (href === '#business' || !target) {
        enterBusiness(true);
      } else {
        enterBusiness(false);
        requestAnimationFrame(() =>
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        );
      }
      return;
    }
    if (target) {
      e.preventDefault();
      showMainView();
      requestAnimationFrame(() =>
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      );
    }
  });
});

/* ── 6. CURRENT YEAR in footer ── */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ── 7. QUOTE FORM submit (Web3Forms) ── */
const quoteForm = document.getElementById('quote-form');
const quoteStatus = document.getElementById('quote-status');
if (quoteForm) {
  quoteForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    quoteStatus.className = 'form-status';
    quoteStatus.textContent = 'Sending…';
    try {
      const res = await fetch(quoteForm.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(quoteForm),
      });
      const data = await res.json();
      if (res.ok) {
        quoteStatus.className = 'form-status ok';
        quoteStatus.textContent = 'Thanks! Your request was sent. I’ll be in touch soon.';
        quoteForm.reset();
      } else {
        quoteStatus.className = 'form-status err';
        quoteStatus.textContent = data.message || 'Something went wrong. Please email me directly.';
      }
    } catch (err) {
      quoteStatus.className = 'form-status err';
      quoteStatus.textContent = 'Network error. Please email me directly.';
    }
  });
}

/* ── 8. BUSINESS GALLERY ── */
/* To add a photo: drop the file in images/gallery/ and add a line below.
   { src: 'images/gallery/FILENAME.jpg', caption: 'Short description' } */
const galleryImages = [
  { src: 'images/gallery/work-outdoor-install.jpg', caption: 'Outdoor security camera installation' },
  { src: 'images/gallery/work-eave-camera.jpg', caption: 'Exterior camera mounted under the eave' },
  { src: 'images/gallery/work-roofline-cabling.jpg', caption: 'Outdoor camera and cabling along the roofline' },
  { src: 'images/gallery/work-exterior-drill.jpg', caption: 'Installing an exterior camera' },
  { src: 'images/gallery/work-soffit-mount.jpg', caption: 'Mounting a camera under the soffit' },
  { src: 'images/gallery/work-indoor-ptz.jpg', caption: 'Indoor pan-tilt camera installed' },
  { src: 'images/gallery/work-indoor-dual.jpg', caption: 'Indoor dual-lens camera installed' },
  { src: 'images/gallery/work-ceiling-corner.jpg', caption: 'Discreet camera in a ceiling corner' },
  { src: 'images/gallery/work-meeting-room-cam.jpg', caption: 'Indoor camera covering a meeting room' },
  { src: 'images/gallery/work-office-cam.jpg', caption: 'Office camera and display setup' },
  { src: 'images/gallery/work-conference-camera.jpg', caption: 'Conference camera setup and configuration' },
  { src: 'images/gallery/work-network-wiring.jpg', caption: 'Structured network wiring and configuration' },
  { src: 'images/gallery/work-wifi-extender.jpg', caption: 'WiFi range extender setup' },
  { src: 'images/gallery/work-poe-switch.jpg', caption: 'PoE network switch installation' },
  { src: 'images/gallery/work-server-rack.jpg', caption: 'Server and network rack configuration' },
  { src: 'images/gallery/work-nvr-monitoring.jpg', caption: 'NVR and multi-camera monitoring setup' },
];

const galleryGrid = document.getElementById('gallery-grid');
if (galleryGrid) {
  if (galleryImages.length === 0) {
    galleryGrid.innerHTML =
      '<p class="gallery-empty">Photos of recent work coming soon.</p>';
  } else {
    galleryImages.forEach((item, idx) => {
      const fig = document.createElement('div');
      fig.className = 'gallery-item';
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.caption || 'ChanceMab Engineering work sample';
      img.loading = 'lazy';
      img.addEventListener('load', () => img.classList.add('loaded'));
      const cap = document.createElement('span');
      cap.className = 'cap';
      cap.textContent = item.caption || '';
      fig.append(img, cap);
      fig.addEventListener('click', () => openLightbox(idx));
      galleryGrid.appendChild(fig);
    });
  }
}

/* ── 9. LIGHTBOX ── */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxCount = document.getElementById('lightbox-count');
let currentIndex = 0;

function showLightbox(i) {
  const total = galleryImages.length;
  currentIndex = (i + total) % total;
  const item = galleryImages[currentIndex];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.caption || '';
  if (lightboxTitle) lightboxTitle.textContent = item.caption || '';
  if (lightboxCount) lightboxCount.textContent = `${currentIndex + 1} / ${total}`;
}
function openLightbox(i) {
  showLightbox(i);
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = '';
  document.body.style.overflow = '';
}
function nextLightbox() { showLightbox(currentIndex + 1); }
function prevLightbox() { showLightbox(currentIndex - 1); }

if (lightbox) {
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-next').addEventListener('click', (e) => { e.stopPropagation(); nextLightbox(); });
  document.getElementById('lightbox-prev').addEventListener('click', (e) => { e.stopPropagation(); prevLightbox(); });
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowRight') nextLightbox();
    else if (e.key === 'ArrowLeft') prevLightbox();
  });
}
