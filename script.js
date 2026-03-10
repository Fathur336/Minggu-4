// LOADING SCREEN
window.addEventListener('load', () => {
  const loadingScreen = document.querySelector('.loading-screen');
  
  // Minimum loading time 2 detik untuk efek visual
  setTimeout(() => {
    loadingScreen.classList.add('fade-out');
    
    // Remove dari DOM setelah animasi selesai
    setTimeout(() => {
      loadingScreen.style.display = 'none';
    }, 500);
  }, 2000);
});


// SMOOTH SCROLLING
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});


// NAVBAR SCROLL EFFECT
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  // Add background on scroll
  if (currentScroll > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  
  // Hide navbar on scroll down, show on scroll up
  if (currentScroll > lastScroll && currentScroll > 500) {
    navbar.style.transform = 'translateY(-100%)';
  } else {
    navbar.style.transform = 'translateY(0)';
  }
  
  lastScroll = currentScroll;
});


// ACTIVE SECTION HIGHLIGHT
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar__links a');

function highlightNav() {
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (window.pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', highlightNav);


// TYPING EFFECT
const heroTitle = document.querySelector('.hero__title');
if (heroTitle) {
  const originalText = heroTitle.innerHTML;
  heroTitle.innerHTML = '';
  
  let charIndex = 0;
  let isTag = false;
  let tagBuffer = '';
  
  function typeWriter() {
    if (charIndex < originalText.length) {
      const char = originalText.charAt(charIndex);
      
      if (char === '<') {
        isTag = true;
        tagBuffer = char;
      } else if (char === '>') {
        isTag = false;
        tagBuffer += char;
        heroTitle.innerHTML += tagBuffer;
        tagBuffer = '';
      } else if (isTag) {
        tagBuffer += char;
      } else {
        heroTitle.innerHTML += char;
      }
      
      charIndex++;
      setTimeout(typeWriter, isTag ? 0 : 60);
    }
  }
  
  setTimeout(typeWriter, 2300);
}


// SKILL CARDS ANIMATION
const observerOptions = {
  threshold: 0.2,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('fade-in');
      }, index * 100);
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);


// Observe skill cards
document.querySelectorAll('.skill-card').forEach(card => {
  card.classList.add('fade-prepare');
  observer.observe(card);
});


// Observe project cards
document.querySelectorAll('.project-card').forEach(card => {
  card.classList.add('fade-prepare');
  observer.observe(card);
});


// PARALLAX EFFECT
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector('.hero__content');
  
  if (hero && scrolled < window.innerHeight) {
    hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    hero.style.opacity = 1 - (scrolled / 700);
  }
});


// SKILL CARD HOVER TILT
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });
  
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
  });
});


// PROJECT CARD INTERACTION
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-10px)';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
  });
});


// CUSTOM CURSOR
const cursor = document.createElement("div");
cursor.className = "custom-cursor";

document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {

  cursor.animate({
    left: e.clientX + "px",
    top: e.clientY + "px"
  }, { duration: 80, fill: "forwards" });

});


// NUMBER COUNTER ANIMATION
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  
  const counter = setInterval(() => {
    start += increment;
    if (start >= target) {
      element.textContent = target;
      clearInterval(counter);
    } else {
      element.textContent = Math.floor(start);
    }
  }, 16);
}


// BUTTON RIPPLE EFFECT
document.querySelectorAll('.btn-primary, .btn-outline').forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    this.appendChild(ripple);
    
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    setTimeout(() => ripple.remove(), 600);
  });
});


// PAGE LOAD ANIMATION
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
  
  // Animate hero elements
  const heroElements = document.querySelectorAll('.hero__badge, .hero__title, .hero__desc, .hero__actions');
  heroElements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add('fade-in-up');
    }, index * 150);
  });
});


// MOBILE MENU (Optional)
const createMobileMenu = () => {
  const nav = document.querySelector('.navbar');
  const navLinks = document.querySelector('.navbar__links');
  
  // Create hamburger button
  const hamburger = document.createElement('button');
  hamburger.className = 'hamburger';
  hamburger.innerHTML = `
    <span></span>
    <span></span>
    <span></span>
  `;
  
  nav.insertBefore(hamburger, navLinks);
  
  // Toggle menu
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
  });
  
  // Close menu when clicking link
  document.querySelectorAll('.navbar__links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      hamburger.classList.remove('active');
    });
  });
};

// Call mobile menu on smaller screens
if (window.innerWidth <= 768) {
  createMobileMenu();
}


// SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll('.section-header, .contact-card-modern');
revealElements.forEach(el => {
  el.classList.add('fade-prepare');
  observer.observe(el);
});


// SMOOTH SCROLL TO TOP
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 500) {
    scrollToTopBtn.classList.add('visible');
  } else {
    scrollToTopBtn.classList.remove('visible');
  }
});

scrollToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});


// DARK / LIGHT MODE
const toggle = document.getElementById("theme-toggle");
const body = document.body;

if (localStorage.getItem("theme") === "light") {
  body.classList.add("light-mode");
  toggle.checked = true;
}

toggle.addEventListener("change", () => {

  if (toggle.checked) {
    body.classList.add("light-mode");
    localStorage.setItem("theme","light");
  } else {
    body.classList.remove("light-mode");
    localStorage.setItem("theme","dark");
  }

});