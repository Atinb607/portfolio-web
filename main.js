// ==========================
//  ATIN BHARDWAJ PORTFOLIO
//  main.js (Vite + Vanilla JS)
// ==========================

// Import styles (required by Vite)
import './style.css';

// ----------------------------------
// HERO: Initial scroll reveal effect
// ----------------------------------
let hasScrolledHero = false;
function handleHeroScroll() {
  if (hasScrolledHero) return;
  if (window.scrollY > 50) {
    hasScrolledHero = true;
    const scrollIndicator = document.getElementById('scrollIndicator');
    const heroTitle = document.querySelector('.hero-title');
    const heroTagline = document.querySelector('.hero-tagline');

    // Hide indicator
    scrollIndicator.classList.add('hide');
    // Animate in title
    setTimeout(() => {
      heroTitle.classList.add('show');
    }, 200);
    // Animate in tagline (stagger)
    setTimeout(() => {
      heroTagline.classList.add('show');
    }, 400);
  }
}

// ----------------------------------
// NAVIGATION: Appearance control
// ----------------------------------
function handleNavVisibility() {
  const navbar = document.getElementById('navbar');
  const heroSection = document.getElementById('hero');
  const heroHeight = heroSection.offsetHeight;

  if (window.scrollY > heroHeight - 100) {
    navbar.classList.remove('hidden');
  } else {
    navbar.classList.add('hidden');
  }
}

// ----------------------------------
// SMOOTH SCROLL for navigation links
// ----------------------------------
function setupSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-link');
  const navBtn = document.querySelector('.nav-btn');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const id = link.getAttribute('href');
      const section = document.querySelector(id);
      if (section) {
        const navHeight = document.getElementById('navbar').offsetHeight;
        const y = section.offsetTop - navHeight;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
      document.getElementById('navMenu').classList.remove('active');
    });
  });
  navBtn.addEventListener('click', () => {
    const contactSection = document.getElementById('contact');
    const navHeight = document.getElementById('navbar').offsetHeight;
    window.scrollTo({ top: contactSection.offsetTop - navHeight, behavior: 'smooth' });
  });
}

// ----------------------------------
// ACTIVE SECTION highlighting in nav
// ----------------------------------
function updateActiveNavLink() {
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('.nav-link');
  const navHeight = document.getElementById('navbar').offsetHeight;
  sections.forEach(section => {
    const top = section.offsetTop - navHeight - 100;
    const bottom = top + section.offsetHeight;
    const scrollPos = window.scrollY;
    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${section.id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

// ----------------------------------
// Intersection Observer fade-in effects
// ----------------------------------
function setupIntersectionObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
  );

  const animEls = document.querySelectorAll(
    '.about-left, .about-right, .project-card, .education-card, .contact-card'
  );
  animEls.forEach(el => observer.observe(el));

  // Project card stagger
  const cards = document.querySelectorAll('.project-card');
  cards.forEach((card, i) => {
    card.style.animationDelay = `${i * 0.1}s`;
  });
  // Skills stagger
  const skills = document.querySelectorAll('.skill-item');
  skills.forEach((item, i) => {
    item.style.animationDelay = `${i * 0.03}s`;
  });
}

// ----------------------------------
// Mobile menu/hamburger
// ----------------------------------
function setupMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
  });
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
      navMenu.classList.remove('active');
      hamburger.classList.remove('active');
    }
  });
}

// ----------------------------------
// SCROLL INDICATOR click → scroll to About
// ----------------------------------
function setupScrollIndicator() {
  const scrollIndicator = document.getElementById('scrollIndicator');
  scrollIndicator.addEventListener('click', () => {
    const aboutSection = document.getElementById('about');
    window.scrollTo({ top: aboutSection.offsetTop, behavior: 'smooth' });
  });
}

// ----------------------------------
// Contact button functionality
// ----------------------------------
function setupContactButton() {
  const contactBtn = document.querySelector('.contact-btn');
  contactBtn.addEventListener('click', () => {
    window.location.href = 'mailto:atin@example.com';
  });
}

// ----------------------------------
// Scroll event: throttle for performance
// ----------------------------------
let ticking = false;
function onScroll() {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      handleHeroScroll();
      handleNavVisibility();
      updateActiveNavLink();
      ticking = false;
    });
    ticking = true;
  }
}

// ----------------------------------
// INIT: Run all setup functions
// ----------------------------------
function init() {
  setupSmoothScroll();
  setupIntersectionObserver();
  setupMobileMenu();
  setupScrollIndicator();
  setupContactButton();
  window.addEventListener('scroll', onScroll);
  handleNavVisibility();
  console.log('Portfolio initialized successfully! 🚀');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
