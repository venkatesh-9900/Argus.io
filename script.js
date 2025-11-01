// Smooth dropdowns placeholder (keeps from breaking your existing script)
document.querySelectorAll('.dropdown').forEach(drop => {
  drop.addEventListener('mouseenter', () => {
    const content = drop.querySelector('.dropdown-content');
    if (content) content.style.display = 'block';
  });

  drop.addEventListener('mouseleave', () => {
    const content = drop.querySelector('.dropdown-content');
    if (content) content.style.display = 'none';
  });
});

// Smooth scrolling for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId && targetId.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Hamburger menu toggle

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    nav.classList.toggle('active');
  });
}

// Sign-up button redirect
const signupBtn = document.getElementById('signupBtn');
if (signupBtn) {
  signupBtn.addEventListener('click', () => {
    window.location.href = "https://example.com/dummy-signup";
  });
}

// Start free trial button redirect
const startTrial = document.getElementById('startTrial');
if (startTrial) {
  startTrial.addEventListener('click', () => {
    window.location.href = "https://example.com/start-trial";
  });
}

// Scroll animations
const animatedEls = document.querySelectorAll('.animate-up');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.2 });
animatedEls.forEach(el => observer.observe(el));

// Highlight nav item on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav a');

function onScroll() {
  const scrollPos = window.scrollY + 120;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    const id = sec.getAttribute('id');
    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach(a => a.classList.remove('active'));
      const activeLink = document.querySelector(`.nav a[href="#${id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
}
window.addEventListener('scroll', onScroll);
onScroll();
