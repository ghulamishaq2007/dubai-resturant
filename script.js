/**
 * ==========================================================================
 * DUBAI CATERERS - LUXURY 3D ANIMATED WEBSITE JAVASCRIPT
 * Vanilla JS - No external dependencies or build tools required.
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all interactive modules
  initPreloader();
  initShimmerCanvas();
  initNavbar();
  init3DHoverEffects();
  initScrollReveal();
  initCounterAnimation();
  initMenuFilter();
  initGalleryLightbox();
  initTestimonialSlider();
  initBookingForm();
  initButtonRipples();
  initBackToTop();
});

/* ==========================================================================
   1. PRELOADER
   ========================================================================== */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('loaded');
    }, 800);
  });

  // Safety fallback in case window load event already fired
  setTimeout(() => {
    if (!preloader.classList.contains('loaded')) {
      preloader.classList.add('loaded');
    }
  }, 2500);
}

/* ==========================================================================
   2. INTERACTIVE GOLD SHIMMER PARTICLES CANVAS
   ========================================================================== */
function initShimmerCanvas() {
  const canvas = document.getElementById('shimmer-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  let mouseX = width / 2;
  let mouseY = height / 2;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Particle Class
  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = -Math.random() * 0.6 - 0.2; // Drifts upward
      this.opacity = Math.random() * 0.7 + 0.2;
      this.goldHue = Math.floor(Math.random() * 25) + 38; // Gold/Amber hsl hue
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Mouse attraction / gentle drift
      const dx = mouseX - this.x;
      const dy = mouseY - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 150) {
        this.x -= (dx / dist) * 0.5;
        this.y -= (dy / dist) * 0.5;
      }

      // Reset when particle goes off top or sides
      if (this.y < 0 || this.x < 0 || this.x > width) {
        this.y = height + 10;
        this.x = Math.random() * width;
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.goldHue}, 85%, 60%, ${this.opacity})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = 'rgba(212, 175, 55, 0.6)';
      ctx.fill();
    }
  }

  const particleCount = Math.min(80, Math.floor(window.innerWidth / 15));
  const particles = [];
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   3. NAVBAR & MOBILE NAVIGATION
   ========================================================================== */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const toggleBtn = document.querySelector('.mobile-toggle');
  const overlay = document.querySelector('.mobile-nav-overlay');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  // Sticky Navbar Transformation
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
    highlightActiveNavLink();
  });

  // Mobile Menu Toggle
  toggleBtn?.addEventListener('click', () => {
    toggleBtn.classList.toggle('active');
    overlay?.classList.toggle('open');
    document.body.style.overflow = overlay?.classList.contains('open') ? 'hidden' : '';
  });

  // Close Mobile Overlay on Link Click
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      toggleBtn?.classList.remove('active');
      overlay?.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Scrollspy logic
  function highlightActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document.querySelectorAll('.nav-link').forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
}

/* ==========================================================================
   4. 3D CARD HOVER & MOUSE PARALLAX EFFECTS
   ========================================================================== */
function init3DHoverEffects() {
  const cards = document.querySelectorAll('.card-3d, .service-card, .hero-3d-card, .menu-card');

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 12; // Inverted for natural tilt
      const rotateY = (centerX - x) / 12;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });

  // Mouse Parallax in Hero Floating Badges
  const heroSection = document.querySelector('.hero');
  const floatingBadges = document.querySelectorAll('.floating-badge');

  if (heroSection && floatingBadges.length) {
    heroSection.addEventListener('mousemove', (e) => {
      const moveX = (e.clientX - window.innerWidth / 2) * 0.02;
      const moveY = (e.clientY - window.innerHeight / 2) * 0.02;

      floatingBadges.forEach((badge, idx) => {
        const factor = (idx + 1) * 1.5;
        badge.style.transform = `translate3d(${moveX * factor}px, ${moveY * factor}px, 0)`;
      });
    });
  }
}

/* ==========================================================================
   5. SCROLL REVEAL ANIMATIONS
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px',
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   6. ANIMATED COUNTER NUMBERS
   ========================================================================== */
function initCounterAnimation() {
  const counters = document.querySelectorAll('.counter-number');
  if (!counters.length) return;

  let animated = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          counters.forEach((counter) => {
            const target = parseInt(counter.getAttribute('data-target') || '0', 10);
            const suffix = counter.getAttribute('data-suffix') || '';
            const duration = 2000;
            const startTime = performance.now();

            function updateCount(currentTime) {
              const elapsedTime = currentTime - startTime;
              const progress = Math.min(elapsedTime / duration, 1);
              // Ease Out Quad
              const currentVal = Math.floor(target * (1 - (1 - progress) * (1 - progress)));

              counter.innerText = currentVal + suffix;

              if (progress < 1) {
                requestAnimationFrame(updateCount);
              } else {
                counter.innerText = target + suffix;
              }
            }

            requestAnimationFrame(updateCount);
          });
        }
      });
    },
    { threshold: 0.5 }
  );

  const counterSection = document.querySelector('.counters-grid');
  if (counterSection) observer.observe(counterSection);
}

/* ==========================================================================
   7. MENU FILTER SYSTEM & DIRECT DISH ORDERING
   ========================================================================== */
function initMenuFilter() {
  const tabs = document.querySelectorAll('.menu-tab');
  const items = document.querySelectorAll('.menu-card');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      items.forEach((item) => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          item.style.display = 'flex';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'translateY(20px)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // Pre-fill form when clicking "Order / Inquire Dish"
  const orderBtns = document.querySelectorAll('.menu-order-btn');
  orderBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.menu-card');
      const dishName = card?.querySelector('.menu-card-title')?.innerText || 'Catering Package';

      const bookingSection = document.getElementById('booking');
      const messageField = document.getElementById('form-message');

      if (messageField) {
        messageField.value = `I am interested in ordering catering featuring: ${dishName}. Please provide a tailored quote.`;
      }

      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ==========================================================================
   8. GALLERY LIGHTBOX POPUP
   ========================================================================== */
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.querySelector('.lightbox-close');
  const prevBtn = document.querySelector('.lightbox-prev');
  const nextBtn = document.querySelector('.lightbox-next');

  if (!lightbox) return;

  let currentIndex = 0;
  const imageList = [];

  galleryItems.forEach((item, index) => {
    const img = item.querySelector('.gallery-img');
    const title = item.querySelector('.gallery-title')?.innerText || '';

    if (img) {
      imageList.push({ src: img.src, alt: title });
    }

    item.addEventListener('click', () => {
      currentIndex = index;
      openLightbox();
    });
  });

  function openLightbox() {
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function updateLightboxContent() {
    if (imageList[currentIndex]) {
      lightboxImg.src = imageList[currentIndex].src;
      lightboxCaption.innerText = imageList[currentIndex].alt;
    }
  }

  closeBtn?.addEventListener('click', closeLightbox);

  prevBtn?.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + imageList.length) % imageList.length;
    updateLightboxContent();
  });

  nextBtn?.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % imageList.length;
    updateLightboxContent();
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevBtn?.click();
    if (e.key === 'ArrowRight') nextBtn?.click();
  });
}

/* ==========================================================================
   9. TESTIMONIAL SLIDER CAROUSEL
   ========================================================================== */
function initTestimonialSlider() {
  const track = document.querySelector('.testimonial-track');
  const slides = document.querySelectorAll('.testimonial-card');
  const dotsContainer = document.querySelector('.slider-dots');

  if (!track || !slides.length) return;

  let currentIndex = 0;
  let autoplayTimer;

  // Create Pagination Dots
  slides.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.classList.add('slider-dot');
    if (idx === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(idx));
    dotsContainer?.appendChild(dot);
  });

  const dots = document.querySelectorAll('.slider-dot');

  function goToSlide(index) {
    currentIndex = index;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
    resetAutoplay();
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    goToSlide(currentIndex);
  }

  function startAutoplay() {
    autoplayTimer = setInterval(nextSlide, 5000);
  }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }

  startAutoplay();

  track.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
  track.addEventListener('mouseleave', startAutoplay);
}

/* ==========================================================================
   10. BOOKING FORM VALIDATION & MODAL
   ========================================================================== */
function initBookingForm() {
  const form = document.getElementById('catering-booking-form');
  const modal = document.getElementById('booking-success-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const bookingRefSpan = document.getElementById('modal-ref-code');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic Validation
    const name = form.querySelector('[name="fullname"]')?.value.trim();
    const email = form.querySelector('[name="email"]')?.value.trim();
    const phone = form.querySelector('[name="phone"]')?.value.trim();
    const eventType = form.querySelector('[name="event_type"]')?.value;
    const date = form.querySelector('[name="event_date"]')?.value;

    if (!name || !email || !phone || !eventType || !date) {
      alert('Please fill in all required fields (Name, Email, Phone, Event Type, and Date).');
      return;
    }

    // Generate Luxury Booking Reference Code
    const refCode = 'DC-' + Math.floor(100000 + Math.random() * 900000);
    if (bookingRefSpan) bookingRefSpan.innerText = refCode;

    // Show Confirmation Modal
    modal?.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Reset Form
    form.reset();
  });

  closeModalBtn?.addEventListener('click', () => {
    modal?.classList.remove('active');
    document.body.style.overflow = '';
  });

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

/* ==========================================================================
   11. BUTTON RIPPLE EFFECTS
   ========================================================================== */
function initButtonRipples() {
  const buttons = document.querySelectorAll('.btn, .menu-order-btn, .menu-tab');

  buttons.forEach((button) => {
    button.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    });
  });
}

/* ==========================================================================
   12. BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
  const backBtn = document.getElementById('back-to-top');
  if (!backBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backBtn.classList.add('visible');
    } else {
      backBtn.classList.remove('visible');
    }
  });

  backBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  });
}
