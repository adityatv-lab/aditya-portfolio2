/*
  SINGULARITY PROTOCOL v5.1 - main.js
  This script manages advanced UI effects, including a dynamic cursor,
  complex scroll-triggered animations, and all original portfolio functionality.
*/

/* --- INTERACTIVE GLOW CURSOR --- */
document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.querySelector('.glow-cursor');
    if (cursor) {
        document.addEventListener('mousemove', e => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });
    }
});

/* --- ORIGINAL NAVIGATION BAR FUNCTIONALITY --- */
function myMenuFunction() {
  var menuBtn = document.getElementById("myNavMenu");
  if (menuBtn.className === "nav-menu") {
    menuBtn.className += " responsive";
  } else {
    menuBtn.className = "nav-menu";
  }
}

/* --- SCROLL-BASED HEADER STYLING --- */
window.onscroll = function() {
  const navHeader = document.getElementById("header");
  if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
    navHeader.classList.add('scrolled');
  } else {
    navHeader.classList.remove('scrolled');
  }
};

/* --- MOBILE MENU CLOSE ON LINK CLICK --- */
const navLinks = document.querySelectorAll('.nav-link');
const menu = document.getElementById('myNavMenu');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (menu.classList.contains('responsive')) {
      menu.classList.remove('responsive');
    }
  });
});

/* --- ORIGINAL TYPING EFFECT --- */
if (document.querySelector(".typedText")) {
    new Typed(".typedText", {
        strings: ["Developer", "Tech Enthusiast", "Business Strategist"],
        loop: true,
        typeSpeed: 100,
        backSpeed: 80,
        backDelay: 2000
    });
}

/* --- COMPLEX SCROLL REVEAL CONFIGURATION --- */
const sr = ScrollReveal({
    origin: 'bottom',
    distance: '60px',
    duration: 1500,
    delay: 200,
    opacity: 0,
    scale: 0.9,
    easing: 'cubic-bezier(0.5, 0, 0, 1)',
    reset: false
});

sr.reveal('.hero-title', { delay: 300 });
sr.reveal('.hero-description', { delay: 400 });
sr.reveal('.social_icons', { delay: 500 });
sr.reveal('.featured-image', { origin: 'right', delay: 400 });
sr.reveal('.top-header', { distance: '40px' });
sr.reveal('.about-container', { delay: 300 });
sr.reveal('.project-box', { interval: 200, scale: 1 });
sr.reveal('.contact-form', { delay: 300 });

/* --- ORIGINAL ACTIVE LINK ON SCROLL --- */
const sections = document.querySelectorAll('section[id]');
function scrollActive() {
  const scrollY = window.pageYOffset;
  sections.forEach(current => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 70;
    const sectionId = current.getAttribute('id');
    const link = document.querySelector('.nav-menu a[href*=' + sectionId + ']');
    if (link) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active-link'));
            link.classList.add('active-link');
        }
    }
  });
}
window.addEventListener('scroll', scrollActive);