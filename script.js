// Lets the CSS hide animated content only when this script is running
document.documentElement.classList.add('js');

// ── HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

function setMenu(open) {
  hamburger.classList.toggle('open', open);
  navLinks.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
}

hamburger.addEventListener('click', () => {
  setMenu(!navLinks.classList.contains('open'));
});

// Close menu when a nav link is clicked
document.querySelectorAll('.nav-close').forEach(link => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) {
    setMenu(false);
    hamburger.focus();
  }
});

// ── SCROLL REVEAL ──
const fadeEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${Math.min(i * 60, 240)}ms`;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // animate once, don't reset
    }
  });
}, { threshold: 0.15 });

fadeEls.forEach(el => observer.observe(el));

// ── FAQ ACCORDION ──
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('active');
      i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });
    if (!isOpen) { item.classList.add('active'); btn.setAttribute('aria-expanded', 'true'); }
  });
});

// ── NAVBAR BACKGROUND ON SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── CONTACT FORM ──
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = form.querySelector('button[type="submit"]');
const requiredFields = form.querySelectorAll('[required]');
form.noValidate = true; // we show our own messages; without JS the browser's still work

function setStatus(text, type = '') {
  formStatus.className = `form-status ${type}`;
  formStatus.textContent = text;
}

function validate(field) {
  let error = '';
  if (!field.value.trim()) error = 'Please fill this in.';
  else if (!field.checkValidity()) error = 'Please enter a valid email, like jane@example.com.';
  document.getElementById(`${field.id}-error`).textContent = error;
  field.setAttribute('aria-invalid', String(Boolean(error)));
  return !error;
}

// Once a field has been flagged, clear its message as soon as it is fixed
requiredFields.forEach(field => field.addEventListener('input', () => {
  if (field.getAttribute('aria-invalid') === 'true') validate(field);
}));

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (submitBtn.disabled) return;

  const invalid = [...requiredFields].filter(field => !validate(field));
  if (invalid.length) {
    setStatus('');
    invalid[0].focus();
    return;
  }

  submitBtn.disabled = true;
  setStatus('Sending...');

  try {
    const res = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form)
    });

    if (res.ok) {
      form.reset();
      setStatus('Message sent! I\'ll get back to you soon.', 'is-success');
    } else if (res.status === 422) {
      setStatus('Your message wasn\'t accepted. Please check your email address and try again.', 'is-error');
    } else {
      throw new Error(`Formspree returned ${res.status}`);
    }
  } catch {
    setStatus('Your message didn\'t send. Please try again, or email us directly.', 'is-error');
  } finally {
    submitBtn.disabled = false;
  }
});
