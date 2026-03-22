// ==================== CURSOR GLOW ====================
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});

// ==================== NAV SCROLL ====================
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// ==================== TYPED TEXT ====================
const roles = [
  'Full Stack Developer',
  'Python Enthusiast',
  'Problem Solver',
  'AI Tools Builder',
  'CSE Student @ LPU',
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typedText');

function typeLoop() {
  const current = roles[roleIndex];

  if (!isDeleting) {
    typedEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeLoop, isDeleting ? 50 : 90);
}

typeLoop();

// ==================== SKILL BAR ANIMATION ====================
const skillBars = document.querySelectorAll('.skill-bar');

const observeSkills = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target.querySelector('.skill-bar-fill');
      const pct = entry.target.dataset.fill;
      fill.style.width = pct + '%';
      observeSkills.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

skillBars.forEach(bar => observeSkills.observe(bar));

// ==================== SECTION REVEAL ON SCROLL ====================
const revealTargets = document.querySelectorAll('.skill-card, .project-card, .achieve-item, .timeline-item, .contact-card');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealTargets.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
  revealObserver.observe(el);
});

// ==================== ACTIVE NAV LINK ====================
const sections = document.querySelectorAll('section[id], nav');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.classList.add('active');
        }
      });
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('section[id]').forEach(s => sectionObserver.observe(s));

// ==================== SMOOTH SCROLL ====================
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ==================== PHOTO EASTER EGG ====================
const photo = document.getElementById('profilePhoto');
if (photo) {
  let clicks = 0;
  photo.addEventListener('click', () => {
    clicks++;
    if (clicks === 3) {
      photo.style.animation = 'spin 0.5s linear';
      setTimeout(() => { photo.style.animation = ''; }, 500);
      clicks = 0;
    }
  });

  // Add spin keyframe dynamically
  const style = document.createElement('style');
  style.textContent = `@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }`;
  document.head.appendChild(style);
}

// ==================== CONSOLE SIGNATURE ====================
console.log('%c Himanshu Singh Portfolio ', 'background:#00ff88;color:#060810;font-family:monospace;font-weight:bold;font-size:14px;padding:6px 12px;border-radius:4px;');
console.log('%c Made with ❤️ + Code ', 'color:#00ff88;font-family:monospace;');
