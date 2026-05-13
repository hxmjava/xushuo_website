// ==================== DOM Elements ====================
const header = document.querySelector('.header');
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
const tabBtns = document.querySelectorAll('.tab-btn');
const productCategories = document.querySelectorAll('.product-category');
const bannerSlides = document.querySelectorAll('.banner-slide');
const bannerDots = document.querySelectorAll('.dot');
const bannerPrev = document.querySelector('.banner-prev');
const bannerNext = document.querySelector('.banner-next');
const backToTop = document.getElementById('backToTop');
const contactForm = document.getElementById('contactForm');

// ==================== Header Scroll ====================
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add/remove scrolled class
    if (currentScroll > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Show/hide back to top button
    if (currentScroll > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }

    lastScroll = currentScroll;
});

// ==================== Mobile Menu ====================
menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Close menu when clicking nav links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// ==================== Active Nav Link ====================
const sections = document.querySelectorAll('section[id]');

function updateActiveLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active');
            } else {
                navLink.classList.remove('active');
            }
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

// ==================== Product Tabs ====================
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const category = btn.dataset.category;

        // Update active tab button
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Show active category
        productCategories.forEach(cat => {
            if (cat.dataset.category === category) {
                cat.classList.add('active');
            } else {
                cat.classList.remove('active');
            }
        });
    });
});

// Footer product links
document.querySelectorAll('.footer-col a[data-category]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const category = link.dataset.category;

        // Activate the corresponding tab
        tabBtns.forEach(btn => {
            if (btn.dataset.category === category) {
                btn.click();
            }
        });

        // Scroll to products section
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
});

// ==================== Banner Slider ====================
let currentSlide = 0;
let slideInterval;

function goToSlide(index) {
    bannerSlides.forEach(slide => slide.classList.remove('active'));
    bannerDots.forEach(dot => dot.classList.remove('active'));

    currentSlide = index;
    if (currentSlide >= bannerSlides.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = bannerSlides.length - 1;

    bannerSlides[currentSlide].classList.add('active');
    bannerDots[currentSlide].classList.add('active');
}

function nextSlide() {
    goToSlide(currentSlide + 1);
}

function prevSlide() {
    goToSlide(currentSlide - 1);
}

// Auto-play
function startSlider() {
    slideInterval = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(slideInterval);
}

// Event listeners
bannerNext.addEventListener('click', () => {
    stopSlider();
    nextSlide();
    startSlider();
});

bannerPrev.addEventListener('click', () => {
    stopSlider();
    prevSlide();
    startSlider();
});

bannerDots.forEach(dot => {
    dot.addEventListener('click', () => {
        stopSlider();
        goToSlide(parseInt(dot.dataset.index));
        startSlider();
    });
});

// Start slider
startSlider();

// ==================== Back to Top ====================
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== Contact Form ====================
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form data
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    // Simple validation
    if (!data.name || !data.email || !data.message) {
        alert('Please fill in all required fields.');
        return;
    }

    // Here you would typically send the data to a server
    // For now, show a success message
    alert('Thank you for your message! We will get back to you soon.');
    contactForm.reset();
});

// ==================== Smooth Scroll for Anchor Links ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 70;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== Lazy Loading Images ====================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==================== Animation on Scroll ====================
function animateOnScroll() {
    const elements = document.querySelectorAll('.advantage-card, .product-card, .info-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Initialize animations
animateOnScroll();

// ==================== Console Welcome ====================
console.log('%c Welcome to Xushuo Trading! ', 'background: #1e3a5f; color: white; font-size: 16px; padding: 10px;');
