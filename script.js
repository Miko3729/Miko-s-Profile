const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Toast helper
const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3800);
}

// Mobile menu and sticky nav state
const nav = document.querySelector('.nav');
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const navAnchors = [...document.querySelectorAll('.nav-links a')];

function closeMenu() {
  navLinks?.classList.remove('open');
  menuBtn?.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
}

menuBtn?.addEventListener('click', () => {
  const isOpen = navLinks?.classList.toggle('open') || false;
  menuBtn.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('menu-open', isOpen);
});

navAnchors.forEach((anchor) => anchor.addEventListener('click', closeMenu));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMenu();
    closeProjectModal();
  }
});

function updateNavShadow() {
  nav?.classList.toggle('scrolled', window.scrollY > 12);
}
updateNavShadow();
window.addEventListener('scroll', updateNavShadow, { passive: true });

// Ambient UI: scroll progress, back-to-top, cursor glow, hero role rotator
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const scrollProgress = document.getElementById('scrollProgress');
function updateScrollProgress() {
  if (!scrollProgress) return;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
  scrollProgress.style.setProperty('--progress', pct.toFixed(4));
}
updateScrollProgress();
window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);

const backToTop = document.getElementById('backToTop');
function updateBackToTop() {
  backToTop?.classList.toggle('show', window.scrollY > 480);
}
updateBackToTop();
window.addEventListener('scroll', updateBackToTop, { passive: true });
backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
});

const cursorGlow = document.getElementById('cursorGlow');
if (cursorGlow && canHover && !prefersReducedMotion) {
  let glowActive = false;
  window.addEventListener('mousemove', (event) => {
    cursorGlow.style.setProperty('--cx', `${event.clientX}px`);
    cursorGlow.style.setProperty('--cy', `${event.clientY}px`);
    if (!glowActive) {
      cursorGlow.classList.add('active');
      glowActive = true;
    }
  });
  document.addEventListener('mouseleave', () => cursorGlow.classList.remove('active'));
}

const heroRoleText = document.getElementById('heroRoleText');
const heroRoles = [
  'Aspiring Full-Stack Web Developer',
  'BSIT Student, Bislig City',
  'Builder of small, useful things',
  'Learning one project at a time'
];
if (heroRoleText) {
  heroRoleText.textContent = heroRoles[0];
  if (!prefersReducedMotion) {
    let roleIndex = 0;
    setInterval(() => {
      roleIndex = (roleIndex + 1) % heroRoles.length;
      heroRoleText.textContent = heroRoles[roleIndex];
      heroRoleText.style.animation = 'none';
      void heroRoleText.offsetWidth;
      heroRoleText.style.animation = '';
    }, 3200);
  }
}

// Smooth scroll and scrollspy
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  });
});

const sections = [...document.querySelectorAll('main section[id]')];
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navAnchors.forEach((anchor) => {
      anchor.classList.toggle('active', anchor.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 });
sections.forEach((section) => spy.observe(section));

// Scroll reveal animation
const revealTargets = [
  ...document.querySelectorAll('.section h2, .eyebrow, .lead, .callout, .info-card, .tl-item, .chip, .soft, .project, .cert-list li, .cert-medal, .exp, .contact-item, .contact-form')
];

revealTargets.forEach((target, index) => {
  target.classList.add('reveal');
  target.style.setProperty('--delay', `${Math.min(index % 7, 6) * 55}ms`);
});

if (prefersReducedMotion) {
  revealTargets.forEach((target) => target.classList.add('visible'));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14 });
  revealTargets.forEach((target) => revealObserver.observe(target));
}

// Timeline draw effect
const timeline = document.querySelector('.timeline');
const tlPulse = document.querySelector('.tl-pulse');
function drawTimeline() {
  if (!timeline) return;
  const rect = timeline.getBoundingClientRect();
  const viewport = window.innerHeight || document.documentElement.clientHeight;
  const progress = Math.min(1, Math.max(0, (viewport * 0.7 - rect.top) / rect.height));
  timeline.style.setProperty('--timeline-progress', progress);
  if (tlPulse) {
    tlPulse.style.top = `${progress * rect.height}px`;
    tlPulse.style.opacity = progress > 0.01 ? '1' : '0';
  }
}
drawTimeline();
window.addEventListener('scroll', drawTimeline, { passive: true });
window.addEventListener('resize', drawTimeline);

// Project details modal
const projectData = {
  whammy: {
    kicker: 'In Progress',
    title: 'Whammy Online Ordering',
    text: 'A complete ordering experience for Whammy Burgers and Footlongs. The project focuses on menu browsing, order capture, and a clear management flow so customers can order quickly and staff can track requests with less friction.',
    tags: ['VS Code', 'Claude AI', 'Lovable', 'Ordering UI']
  },
  graph: {
    kicker: 'Live Project',
    title: 'Graph Theory in Real Life',
    text: 'An interactive visualizer that turns vertices, edges, weighted paths, Dijkstra logic, and graph traversal ideas into something easier to explore. It connects math concepts to real network examples.',
    tags: ['VS Code', 'Claude AI', 'Graph Theory', 'Visualizer']
  }
};

const projectModal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalKicker = document.getElementById('modalKicker');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const modalTags = document.getElementById('modalTags');
let lastFocused = null;

function openProjectModal(projectKey) {
  const project = projectData[projectKey];
  if (!project || !projectModal) return;
  lastFocused = document.activeElement;
  modalKicker.textContent = project.kicker;
  modalTitle.textContent = project.title;
  modalText.textContent = project.text;
  modalTags.innerHTML = project.tags.map((tag) => `<span>${tag}</span>`).join('');
  projectModal.classList.add('open');
  projectModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  modalClose?.focus();
}

function closeProjectModal() {
  if (!projectModal?.classList.contains('open')) return;
  projectModal.classList.remove('open');
  projectModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  lastFocused?.focus?.();
}

document.querySelectorAll('[data-project]').forEach((button) => {
  button.addEventListener('click', () => openProjectModal(button.dataset.project));
});

modalClose?.addEventListener('click', closeProjectModal);
projectModal?.addEventListener('click', (event) => {
  if (event.target === projectModal) closeProjectModal();
});

document.querySelector('.link-accent')?.addEventListener('click', (event) => {
  event.preventDefault();
  showToast('These are the featured projects for now. Add a projects page later and this link can point there.');
});

// Cursor-tracked tilt + spotlight for cards, magnetic pull for primary buttons
function attachCardSignal(el, withTilt) {
  el.addEventListener('mousemove', (event) => {
    const rect = el.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;
    el.style.setProperty('--mx', `${relX * 100}%`);
    el.style.setProperty('--my', `${relY * 100}%`);
    if (withTilt) {
      const px = relX - 0.5;
      const py = relY - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(py * -6).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-5px)`;
    }
  });
  if (withTilt) {
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  }
}

if (canHover && !prefersReducedMotion) {
  document.querySelectorAll('.info-card, .tl-card, .project, .exp, .soft').forEach((el) => attachCardSignal(el, true));
  document.querySelectorAll('.contact-form').forEach((el) => attachCardSignal(el, false));

  const clamp = (value, max) => Math.max(-max, Math.min(max, value));
  document.querySelectorAll('.btn-primary, .btn-secondary').forEach((btn) => {
    btn.addEventListener('mousemove', (event) => {
      const rect = btn.getBoundingClientRect();
      const dx = clamp((event.clientX - rect.left - rect.width / 2) * 0.25, 8);
      const dy = clamp((event.clientY - rect.top - rect.height / 2) * 0.25, 8);
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
}

// Contact form validation with mailto fallback
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
const submitButton = form?.querySelector('button[type="submit"]');

function fieldError(field) {
  let error = field.parentElement.querySelector('.field-error');
  if (!error) {
    error = document.createElement('p');
    error.className = 'field-error';
    field.parentElement.appendChild(error);
  }
  return error;
}

function validateField(field) {
  const value = field.value.trim();
  let message = '';
  if (!value) message = 'This field is required.';
  if (!message && field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    message = 'Enter a valid email address.';
  }
  field.classList.toggle('is-invalid', Boolean(message));
  field.setAttribute('aria-invalid', String(Boolean(message)));
  fieldError(field).textContent = message;
  return !message;
}

form?.querySelectorAll('input, textarea').forEach((field) => {
  field.addEventListener('blur', () => validateField(field));
  field.addEventListener('input', () => {
    if (field.classList.contains('is-invalid')) validateField(field);
  });
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = [...form.querySelectorAll('input, textarea')];
  if (!fields.every(validateField)) {
    status.textContent = 'Please fix the highlighted fields.';
    showToast('Please complete the form before sending.');
    return;
  }

  const data = new FormData(form);
  const name = data.get('name').trim();
  const email = data.get('email').trim();
  const message = data.get('message').trim();
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

  submitButton.disabled = true;
  submitButton.textContent = 'Opening email...';
  status.textContent = 'Opening your email app with the message filled in.';
  window.location.href = `mailto:mjhonmiko@gmail.com?subject=${subject}&body=${body}`;

  setTimeout(() => {
    submitButton.disabled = false;
    submitButton.textContent = 'Send Message';
    form.reset();
    showToast('Message prepared in your email app.');
  }, 700);
});

// Resume download placeholder
document.getElementById('downloadBtn')?.addEventListener('click', () => {
  showToast('Resume PDF is coming soon. Add resume.pdf and update this button when it is ready.');
});

// Animated hero network
const canvas = document.getElementById('heroMesh');
const ctx = canvas?.getContext('2d');
if (canvas && ctx && !prefersReducedMotion) {
  let width = 0;
  let height = 0;
  let points = [];
  const pointer = { x: -9999, y: -9999 };

  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    heroSection.addEventListener('mousemove', (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    });
    heroSection.addEventListener('mouseleave', () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });
  }

  function resizeCanvas() {
    const ratio = window.devicePixelRatio || 1;
    width = canvas.offsetWidth;
    height = canvas.offsetHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = width < 760 ? 24 : 40;
    points = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.24
    }));
  }

  function renderMesh() {
    ctx.clearRect(0, 0, width, height);
    points.forEach((point) => {
      point.x += point.vx;
      point.y += point.vy;
      if (point.x < 0 || point.x > width) point.vx *= -1;
      if (point.y < 0 || point.y > height) point.vy *= -1;

      const dx = point.x - pointer.x;
      const dy = point.y - pointer.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 120 && distance > 0.01) {
        const force = ((120 - distance) / 120) * 0.7;
        point.x += (dx / distance) * force;
        point.y += (dy / distance) * force;
      }
    });

    for (let i = 0; i < points.length; i += 1) {
      for (let j = i + 1; j < points.length; j += 1) {
        const a = points[i];
        const b = points[j];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance < 150) {
          ctx.strokeStyle = `rgba(134, 242, 228, ${0.16 * (1 - distance / 150)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    points.forEach((point) => {
      ctx.fillStyle = 'rgba(134, 242, 228, 0.42)';
      ctx.beginPath();
      ctx.arc(point.x, point.y, 2, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(renderMesh);
  }

  resizeCanvas();
  renderMesh();
  window.addEventListener('resize', resizeCanvas);
}
