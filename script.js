// ============================================================
// CIEQEN — script.js
// ============================================================

// --- Mobile Nav ---
var navToggle = document.getElementById('nav-toggle');
var navClose  = document.getElementById('nav-close');
var navMenu   = document.getElementById('nav-menu');

if (navToggle) {
  navToggle.addEventListener('click', function () {
    navMenu.classList.add('show-menu');
  });
}
if (navClose) {
  navClose.addEventListener('click', function () {
    navMenu.classList.remove('show-menu');
  });
}

// Close on nav link click
var navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    navMenu.classList.remove('show-menu');
  });
});

// --- Active nav link ---
var currentPage = window.location.pathname.split('/').pop();
navLinks.forEach(function (link) {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});

// --- Header scroll shadow ---
window.addEventListener('scroll', function () {
  var header = document.querySelector('header');
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }
}, { passive: true });

// --- Scroll animations ---
document.addEventListener('DOMContentLoaded', function () {
  var animEls = document.querySelectorAll('.anim');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    animEls.forEach(function (el) { observer.observe(el); });
  } else {
    animEls.forEach(function (el) { el.classList.add('visible'); });
  }
});
