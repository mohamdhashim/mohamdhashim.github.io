// ================================================
// Typing Effect
// ================================================
const roles = [
  'Senior Backend Engineer',
  'AI-First Engineer',
  'Automation Enthusiast',
  'AI Agent Builder',
  'Distributed Systems Nerd',
  'Game Dev Tinkerer',
  'Security Book Reader',
];

const typedEl = document.getElementById('typedRole');

if (typedEl) {
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 80;

  function typeRole() {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
      typedEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === currentRole.length) {
        isDeleting = true;
        typingSpeed = 2000; // pause before deleting
      } else {
        typingSpeed = 80 + Math.random() * 40;
      }
    } else {
      typedEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 400; // pause before next word
      } else {
        typingSpeed = 40;
      }
    }

    setTimeout(typeRole, typingSpeed);
  }

  setTimeout(typeRole, 800);
}

// ================================================
// Mobile Menu
// ================================================
const hamburger = document.querySelector('.nav__hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('mobile-menu--open');
    hamburger.classList.toggle('nav__hamburger--open');
  });

  // Close on link click
  mobileMenu.querySelectorAll('.mobile-menu__link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('mobile-menu--open');
      hamburger.classList.remove('nav__hamburger--open');
    });
  });
}

// ================================================
// Scroll fade-in for sections
// ================================================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.section, .project-card, .timeline__item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
  observer.observe(el);
});

// Don't hide the hero section
document.querySelectorAll('.hero *').forEach(el => {
  el.style.opacity = '';
  el.style.transform = '';
});
