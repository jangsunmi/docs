/**
 * BeautyShield AI - Main JavaScript
 * Common functionality across all pages
 */

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Navbar scroll effect (landing page)
const navLanding = document.querySelector('.nav-landing');
if (navLanding) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navLanding.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
      navLanding.style.boxShadow = 'none';
    }
  });
}

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.animate-fadeInUp').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Mobile sidebar toggle
const sidebar = document.querySelector('.sidebar');
if (sidebar) {
  // Create mobile menu button if not exists
  const topbar = document.querySelector('.topbar');
  if (topbar && window.innerWidth <= 768) {
    const menuBtn = document.createElement('button');
    menuBtn.className = 'btn btn-icon btn-ghost';
    menuBtn.innerHTML = '&#x2630;';
    menuBtn.style.marginRight = 'var(--space-md)';
    menuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
    topbar.insertBefore(menuBtn, topbar.firstChild);

    // Close sidebar on outside click
    document.addEventListener('click', (e) => {
      if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    });
  }
}

// Format numbers with commas
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Animate counter
function animateCounter(element, target, duration = 1000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    element.textContent = formatNumber(Math.floor(current));
  }, 16);
}

console.log('BeautyShield AI loaded successfully');
