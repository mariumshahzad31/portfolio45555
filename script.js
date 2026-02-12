// ===== Navigation Toggle (Hamburger Menu) =====
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav__link');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('show');
    navToggle.classList.toggle('active');
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show');
        navToggle.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('show');
        navToggle.classList.remove('active');
    }
});

// ===== Smooth Scrolling =====
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Active Navigation Link on Scroll =====
const sections = document.querySelectorAll('.section, .hero');

window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.pageYOffset + 150;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== Header Scroll Effect =====
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// ===== Projects Slider =====
const projectsTrack = document.getElementById('projects-track');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const projectCards = document.querySelectorAll('.project__card');

let currentIndex = 0;
const cardWidth = projectCards[0].offsetWidth + 32; // card width + gap

// Calculate how many cards to show based on viewport
function getVisibleCards() {
    const containerWidth = projectsTrack.parentElement.offsetWidth;
    return Math.floor(containerWidth / cardWidth);
}

function updateSlider() {
    const visibleCards = getVisibleCards();
    const maxIndex = Math.max(0, projectCards.length - visibleCards);
    const translateX = -currentIndex * cardWidth;
    projectsTrack.style.transform = `translateX(${translateX}px)`;
    
    // Update button states
    prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
    prevBtn.style.pointerEvents = currentIndex === 0 ? 'none' : 'auto';
    
    nextBtn.style.opacity = currentIndex >= maxIndex ? '0.5' : '1';
    nextBtn.style.pointerEvents = currentIndex >= maxIndex ? 'none' : 'auto';
}

prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
    }
});

nextBtn.addEventListener('click', () => {
    const visibleCards = getVisibleCards();
    const maxIndex = Math.max(0, projectCards.length - visibleCards);
    if (currentIndex < maxIndex) {
        currentIndex++;
        updateSlider();
    }
});

// Touch/swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

projectsTrack.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

projectsTrack.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next
            nextBtn.click();
        } else {
            // Swipe right - prev
            prevBtn.click();
        }
    }
}

// Mouse drag support for desktop
let isDragging = false;
let startX = 0;
let scrollLeft = 0;

projectsTrack.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.pageX - projectsTrack.offsetLeft;
    scrollLeft = currentIndex * cardWidth;
    projectsTrack.style.cursor = 'grabbing';
});

projectsTrack.addEventListener('mouseleave', () => {
    isDragging = false;
    projectsTrack.style.cursor = 'grab';
});

projectsTrack.addEventListener('mouseup', () => {
    isDragging = false;
    projectsTrack.style.cursor = 'grab';
});

projectsTrack.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - projectsTrack.offsetLeft;
    const walk = (x - startX) * 2;
    const newScroll = scrollLeft - walk;
    const visibleCards = getVisibleCards();
    const maxIndex = Math.max(0, projectCards.length - visibleCards);
    
    currentIndex = Math.max(0, Math.min(maxIndex, Math.round(newScroll / cardWidth)));
    updateSlider();
});

// Initialize slider
window.addEventListener('resize', () => {
    updateSlider();
});
updateSlider();

// ===== Progress Bars Animation =====
const progressBars = document.querySelectorAll('.progress-bar__fill');

function animateProgressBars() {
    progressBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        bar.style.width = `${progress}%`;
    });
}

// Intersection Observer for progress bars
const progressBarObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateProgressBars();
            progressBarObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const logicSection = document.getElementById('logic');
if (logicSection) {
    progressBarObserver.observe(logicSection);
}

// ===== Skill Cards Animation =====
const skillCategories = document.querySelectorAll('.skill__category');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

skillCategories.forEach(category => {
    category.style.opacity = '0';
    category.style.transform = 'translateY(20px)';
    category.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    skillObserver.observe(category);
});

// ===== Project Cards Animation =====
const projectObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            projectObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

projectCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    projectObserver.observe(card);
});

// ===== Contact Form Handling =====
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Create mailto link (you can replace this with actual form submission logic)
    const mailtoLink = `mailto:maryamshahzad0031@gmail.com?subject=Contact from ${name}&body=${encodeURIComponent(message)}\n\nFrom: ${email}`;
    window.location.href = mailtoLink;
    
    // Show success message
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Message Sent!';
    submitBtn.style.background = 'var(--accent-green)';
    
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
        contactForm.reset();
    }, 3000);
});

// ===== Scroll to Top Button (Optional Enhancement) =====
const createScrollToTop = () => {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '↑';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.setAttribute('aria-label', 'Scroll to top');
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--gradient-1);
        color: white;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    `;
    
    document.body.appendChild(scrollBtn);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.visibility = 'visible';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.visibility = 'hidden';
        }
    });
    
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    scrollBtn.addEventListener('mouseenter', () => {
        scrollBtn.style.transform = 'scale(1.1)';
    });
    
    scrollBtn.addEventListener('mouseleave', () => {
        scrollBtn.style.transform = 'scale(1)';
    });
};

createScrollToTop();

// ===== Initialize on Load =====
window.addEventListener('load', () => {
    // Set initial active nav link
    const heroSection = document.getElementById('hero');
    if (window.pageYOffset < heroSection.offsetHeight) {
        navLinks[0].classList.add('active');
    }
});
