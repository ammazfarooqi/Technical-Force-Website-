// Loading Screen Functionality
// class LoadingScreen {
//     constructor() {
//         this.loadingScreen = document.getElementById('loadingScreen');
//         this.mainContent = document.getElementById('mainContent');
//         this.progressFill = document.querySelector('.progress-fill');
//         this.progressPercentage = document.querySelector('.progress-percentage');
//         this.currentProgress = 0;
//         this.targetProgress = 0;
        
//         // Add error handling
//         if (!this.loadingScreen || !this.mainContent) {
//             console.warn('Loading screen elements not found, skipping loading animation');
//             this.showContentImmediately();
//             return;
//         }
        
//         this.init();
//     }
    
//     showContentImmediately() {
//         // Fallback method to show content immediately
//         const mainContent = document.getElementById('mainContent');
//         const loadingScreen = document.getElementById('loadingScreen');
        
//         if (mainContent) {
//             mainContent.style.opacity = '1';
//             mainContent.classList.add('show');
//         }
        
//         if (loadingScreen) {
//             loadingScreen.style.display = 'none';
//         }
        
//         // Initialize main website functionality
//         setTimeout(() => {
//             if (typeof init === 'function') {
//                 init();
//             }
//         }, 100);
//     }
    
//     init() {
//         try {
//             // Override CSS animation to prevent auto-hide
//             this.loadingScreen.style.animation = 'none';
            
//             // Show loading screen initially
//             this.mainContent.style.opacity = '0';
            
//             // Start loading simulation
//             this.simulateLoading();
            
//             // Listen for actual page load
//             this.setupPageLoadListeners();
            
//             // Failsafe: Force show content after 6 seconds regardless
//             setTimeout(() => {
//                 if (!this.loadingScreen.classList.contains('fade-out')) {
//                     console.warn('Loading took too long, forcing content display');
//                     this.completeLoading();
//                 }
//             }, 6000);
            
//         } catch (error) {
//             console.error('Loading screen error:', error);
//             this.showContentImmediately();
//         }
//     }
    
//     simulateLoading() {
//         // Simulate loading progress
//         const loadingSteps = [
//             { progress: 20, delay: 300, text: "Loading assets..." },
//             { progress: 40, delay: 500, text: "Preparing interface..." },
//             { progress: 60, delay: 400, text: "Initializing components..." },
//             { progress: 80, delay: 600, text: "Almost ready..." },
//             { progress: 100, delay: 300, text: "Welcome!" }
//         ];
        
//         let currentStep = 0;
        
//         const executeStep = () => {
//             if (currentStep < loadingSteps.length) {
//                 const step = loadingSteps[currentStep];
                
//                 setTimeout(() => {
//                     this.updateProgress(step.progress);
//                     this.updateLoadingText(step.text);
//                     currentStep++;
//                     executeStep();
//                 }, step.delay);
//             } else {
//                 // Complete loading
//                 setTimeout(() => {
//                     this.completeLoading();
//                 }, 500);
//             }
//         };
        
//         executeStep();
//     }
    
//     setupPageLoadListeners() {
//         // Ensure minimum loading time for UX
//         const minLoadingTime = 2500;
//         const startTime = Date.now();
        
//         window.addEventListener('load', () => {
//             const loadTime = Date.now() - startTime;
//             const remainingTime = Math.max(0, minLoadingTime - loadTime);
            
//             setTimeout(() => {
//                 if (this.currentProgress < 100) {
//                     this.updateProgress(100);
//                     setTimeout(() => this.completeLoading(), 300);
//                 }
//             }, remainingTime);
//         });
//     }
    
//     updateProgress(targetProgress) {
//         this.targetProgress = targetProgress;
//         this.animateProgress();
//     }
    
//     animateProgress() {
//         const progressAnimation = () => {
//             if (this.currentProgress < this.targetProgress) {
//                 this.currentProgress += 2;
//                 if (this.currentProgress > this.targetProgress) {
//                     this.currentProgress = this.targetProgress;
//                 }
                
//                 this.progressFill.style.width = `${this.currentProgress}%`;
//                 this.progressPercentage.textContent = `${Math.round(this.currentProgress)}%`;
                
//                 if (this.currentProgress < this.targetProgress) {
//                     requestAnimationFrame(progressAnimation);
//                 }
//             }
//         };
        
//         requestAnimationFrame(progressAnimation);
//     }
    
//     updateLoadingText(text) {
//         const loadingText = document.querySelector('.loading-text p');
//         if (loadingText) {
//             loadingText.style.opacity = '0';
//             setTimeout(() => {
//                 loadingText.textContent = text;
//                 loadingText.style.opacity = '1';
//             }, 200);
//         }
//     }
    
//     completeLoading() {
//         try {
//             // Add fade out class
//             this.loadingScreen.classList.add('fade-out');
            
//             // Show main content
//             setTimeout(() => {
//                 this.mainContent.style.opacity = '1';
//                 this.mainContent.classList.add('show');
                
//                 // Remove loading screen from DOM after animation
//                 setTimeout(() => {
//                     if (this.loadingScreen && this.loadingScreen.parentNode) {
//                         this.loadingScreen.style.display = 'none';
//                     }
                    
//                     // Initialize main website functionality
//                     try {
//                         if (typeof init === 'function') {
//                             init();
//                         }
//                     } catch (error) {
//                         console.error('Error initializing website:', error);
//                         // Continue anyway, basic content should still be visible
//                     }
//                 }, 800);
//             }, 200);
            
//         } catch (error) {
//             console.error('Error completing loading:', error);
//             // Force show content as fallback
//             this.showContentImmediately();
//         }
//     }
// }

// Initialize Loading Screen
// document.addEventListener('DOMContentLoaded', () => {
//     try {
//         new LoadingScreen();
//     } catch (error) {
//         console.error('Failed to initialize loading screen:', error);
        
//         // Fallback: Show content immediately
//         const mainContent = document.getElementById('mainContent');
//         const loadingScreen = document.getElementById('loadingScreen');
        
//         if (mainContent) {
//             mainContent.style.opacity = '1';
//             mainContent.classList.add('show');
//         }
        
//         if (loadingScreen) {
//             loadingScreen.style.display = 'none';
//         }
        
//         // Try to initialize main functionality
//         setTimeout(() => {
//             if (typeof init === 'function') {
//                 try {
//                     init();
//                 } catch (initError) {
//                     console.error('Error initializing website:', initError);
//                 }
//             }
//         }, 100);
//     }
// });

// Additional fallback: Show content after 8 seconds no matter what
setTimeout(() => {
    const mainContent = document.getElementById('mainContent');
    const loadingScreen = document.getElementById('loadingScreen');
    
    if (mainContent && mainContent.style.opacity !== '1') {
        console.warn('Emergency fallback: Forcing content display');
        mainContent.style.opacity = '1';
        mainContent.classList.add('show');
    }
    
    if (loadingScreen && !loadingScreen.classList.contains('fade-out')) {
        loadingScreen.style.display = 'none';
    }
}, 8000);

// DOM Elements
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const mouseFollower = document.getElementById('mouseFollower');
const canvas = document.getElementById('backgroundCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;

const customCursor = document.getElementById('customCursor');
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');
const contactForm = document.getElementById('contactForm');

// Animation Variables
let particles = [];
let animationId;

let cursorX = 0;
let cursorY = 0;

// Initialize
function init() {
    console.log('Initializing website...');
    
    try {
        // Check if elements exist
        console.log('Canvas:', canvas);
        console.log('Custom Cursor:', customCursor);
        console.log('Hero Canvas:', heroCanvas);
        
        // Initialize each component with error handling
        try { initCanvas(); } catch (e) { console.warn('Canvas init failed:', e); }
        try { initHeroParticles(); } catch (e) { console.warn('Hero particles init failed:', e); }
        try { initCustomCursor(); } catch (e) { console.warn('Custom cursor init failed:', e); }
        try { setupScrollAnimations(); } catch (e) { console.warn('Scroll animations setup failed:', e); }
        try { animateCounters(); } catch (e) { console.warn('Counter animation failed:', e); }
        try { addButtonEffects(); } catch (e) { console.warn('Button effects failed:', e); }
        try { addParallaxEffect(); } catch (e) { console.warn('Parallax effect failed:', e); }
        try { initEnhancedTestimonials(); } catch (e) { console.warn('Testimonials init failed:', e); }
        try { initScrollAnimations(); } catch (e) { console.warn('Scroll animations init failed:', e); }
        try { initModernScrollAnimations(); } catch (e) { console.warn('Modern scroll animations failed:', e); }
        
        console.log('Website initialized!');
        
    } catch (error) {
        console.error('Error during website initialization:', error);
        // Continue anyway - basic content should still work
    }
}

// Custom Scroll Animation for Service Cards
function initScrollAnimations() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    serviceCards.forEach(card => {
        observer.observe(card);
    });
}

// Modern Scroll-Based Animation with IntersectionObserver
function initModernScrollAnimations() {
    // Create observer for testimonial cards
    const testimonialObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = `${index * 0.1}s`;
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe testimonial cards
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    testimonialCards.forEach(card => {
        testimonialObserver.observe(card);
    });

    // General scroll animation observer
    const generalObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe various elements
    const animatedElements = document.querySelectorAll('.service-card, .project-card, .team-card, .about-stats .stat');
    animatedElements.forEach(element => {
        generalObserver.observe(element);
    });
}

// Custom Cursor Functions
function initCustomCursor() {
    if (window.innerWidth <= 768) return; // Disable on mobile
    
    if (!customCursor || !cursorDot || !cursorOutline) {
        console.error('Cursor elements not found');
        return;
    }
    
    document.addEventListener('mousemove', updateCursor);
    
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .btn, .service-card, .project-card, .team-card');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            customCursor.classList.add('cursor-hover');
        });
        
        el.addEventListener('mouseleave', () => {
            customCursor.classList.remove('cursor-hover');
        });
    });
}

function updateCursor(e) {
    if (!cursorDot || !cursorOutline) return;
    
    cursorX = e.clientX;
    cursorY = e.clientY;
    
    // Update cursor dot immediately
    cursorDot.style.left = cursorX + 'px';
    cursorDot.style.top = cursorY + 'px';
    
    // Update cursor outline with delay
    setTimeout(() => {
        if (cursorOutline) {
            cursorOutline.style.left = cursorX + 'px';
            cursorOutline.style.top = cursorY + 'px';
        }
    }, 50);
}

// Hero Particles Functions
function initHeroParticles() {
    const hero = document.querySelector('.hero');
    if (!hero || !heroCanvas || !heroCtx) {
        console.error('Hero elements not found');
        return;
    }
    
    heroCanvas.width = window.innerWidth;
    heroCanvas.height = window.innerHeight;
    
    createHeroParticles();
    animateHeroParticles();
}

function createHeroParticles() {
    heroParticles = [];
    const numParticles = Math.min(100, Math.floor(window.innerWidth / 15));
    
    for (let i = 0; i < numParticles; i++) {
        heroParticles.push({
            x: Math.random() * heroCanvas.width,
            y: Math.random() * heroCanvas.height,
            vx: (Math.random() - 0.5) * 1,
            vy: (Math.random() - 0.5) * 1,
            radius: Math.random() * 3 + 1,
            opacity: Math.random() * 0.8 + 0.2,
            color: Math.random() > 0.5 ? '#6366f1' : '#8b5cf6'
        });
    }
}

function animateHeroParticles() {
    heroCtx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
    
    // Update and draw particles
    heroParticles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Wrap around screen
        if (particle.x < 0) particle.x = heroCanvas.width;
        if (particle.x > heroCanvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = heroCanvas.height;
        if (particle.y > heroCanvas.height) particle.y = 0;
        
        // Draw particle
        heroCtx.beginPath();
        heroCtx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        heroCtx.fillStyle = particle.color + Math.floor(particle.opacity * 255).toString(16).padStart(2, '0');
        heroCtx.fill();
    });
    
    // Draw connections between particles
    drawHeroConnections();
    
    // Mouse interaction
    if (mouseX && mouseY) {
        drawMouseHeroConnections();
    }
    
    heroAnimationId = requestAnimationFrame(animateHeroParticles);
}

function drawHeroConnections() {
    for (let i = 0; i < heroParticles.length; i++) {
        for (let j = i + 1; j < heroParticles.length; j++) {
            const dx = heroParticles[i].x - heroParticles[j].x;
            const dy = heroParticles[i].y - heroParticles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 120) {
                const opacity = (120 - distance) / 120 * 0.5;
                heroCtx.beginPath();
                heroCtx.moveTo(heroParticles[i].x, heroParticles[i].y);
                heroCtx.lineTo(heroParticles[j].x, heroParticles[j].y);
                heroCtx.strokeStyle = `rgba(99, 102, 241, ${opacity})`;
                heroCtx.lineWidth = 1;
                heroCtx.stroke();
            }
        }
    }
}

function drawMouseHeroConnections() {
    if (mouseY > window.innerHeight) return; // Only in hero section
    
    heroParticles.forEach(particle => {
        const dx = mouseX - particle.x;
        const dy = mouseY - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 150) {
            const opacity = (150 - distance) / 150 * 0.8;
            heroCtx.beginPath();
            heroCtx.moveTo(particle.x, particle.y);
            heroCtx.lineTo(mouseX, mouseY);
            heroCtx.strokeStyle = `rgba(139, 92, 246, ${opacity})`;
            heroCtx.lineWidth = 2;
            heroCtx.stroke();
            
            // Attract particles to mouse
            particle.vx += (mouseX - particle.x) * 0.0001;
            particle.vy += (mouseY - particle.y) * 0.0001;
        }
    });
}

// Initialize canvas
function initCanvas() {
    if (!canvas || !ctx) {
        console.error('Canvas or context not found');
        return;
    }
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    createParticles();
    animateParticles();
}

// Create particles for background animation
function createParticles() {
    particles = [];
    const numParticles = Math.floor((canvas.width * canvas.height) / 20000);
    
    for (let i = 0; i < numParticles; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            radius: Math.random() * 1.5 + 0.5,
            opacity: Math.random() * 0.3 + 0.1
        });
    }
}

// Animate particles
function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Update and draw particles
    particles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Wrap around screen
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;
        
        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99, 102, 241, ${particle.opacity})`;
        ctx.fill();
    });
    
    // Draw connections
    drawConnections();
    
    animationId = requestAnimationFrame(animateParticles);
}

// Draw connections between particles
function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 80) {
                const opacity = (80 - distance) / 80 * 0.2;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = `rgba(99, 102, 241, ${opacity})`;
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }
        }
    }
}

// Navbar scroll effect
function handleScroll() {
    const scrolled = window.pageYOffset > 50;
    navbar.classList.toggle('scrolled', scrolled);
}

// Mobile menu toggle
function toggleMobileMenu() {
    const isActive = navMenu.classList.contains('active');
    
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
    
    // Manage body scroll and add/remove nav-open class
    if (!isActive) {
        document.body.classList.add('nav-open');
        // Store current scroll position
        document.body.style.top = `-${window.scrollY}px`;
    } else {
        document.body.classList.remove('nav-open');
        // Restore scroll position
        const scrollY = document.body.style.top;
        document.body.style.top = '';
        if (scrollY) {
            window.scrollTo(0, parseInt(scrollY || '0') * -1);
        }
    }
    
    // Add ARIA attributes for accessibility
    hamburger.setAttribute('aria-expanded', !isActive);
    navMenu.setAttribute('aria-hidden', isActive);
}

// Smooth scroll for navigation links
function smoothScroll(e) {
    e.preventDefault();
    const href = e.target.getAttribute('href');
    
    if (href.startsWith('#')) {
        const targetElement = document.querySelector(href);
        if (targetElement) {
            const headerOffset = 100;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            // Close mobile menu if open and restore body scroll
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                document.body.classList.remove('nav-open');
                
                // Restore scroll position before scrolling to target
                const scrollY = document.body.style.top;
                document.body.style.top = '';
                if (scrollY) {
                    window.scrollTo(0, parseInt(scrollY || '0') * -1);
                }
                
                // Add ARIA attributes
                hamburger.setAttribute('aria-expanded', 'false');
                navMenu.setAttribute('aria-hidden', 'true');
                
                // Small delay to ensure body scroll is restored before smooth scroll
                setTimeout(() => {
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }, 50);
            } else {
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    }
}

// Mouse follower effect
function updateMouseFollower(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    mouseFollower.style.left = mouseX + 'px';
    mouseFollower.style.top = mouseY + 'px';
}

// Intersection Observer for scroll animations
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Add animation class to elements
    const animateElements = document.querySelectorAll('.about, .services, .projects, .team, .contact');
    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
    
    // Animate service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.classList.add('animate-on-scroll');
        card.style.animationDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Animate project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.classList.add('animate-on-scroll');
        card.style.animationDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Animate team cards
    const teamCards = document.querySelectorAll('.team-card');
    teamCards.forEach((card, index) => {
        card.classList.add('animate-on-scroll');
        card.style.animationDelay = `${index * 0.15}s`;
        observer.observe(card);
    });
}

// Enhanced testimonial slider with smooth transitions and animations
function initEnhancedTestimonials() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const navDots = document.querySelectorAll('.nav-dot');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const track = document.querySelector('.testimonials-track');
    
    if (testimonialCards.length === 0 || navDots.length === 0 || !track) return;
    
    let currentIndex = 0;
    const totalCards = testimonialCards.length;
    let autoSlideInterval;
    
    function updateSlider(index, animate = true) {
        // Remove active class from all cards and dots
        testimonialCards.forEach(card => card.classList.remove('active'));
        navDots.forEach(dot => dot.classList.remove('active'));
        
        // Add active class to current card and dot
        if (testimonialCards[index]) {
            testimonialCards[index].classList.add('active');
        }
        if (navDots[index]) {
            navDots[index].classList.add('active');
        }
        
        // Move the track to show the current card
        const translateX = -index * 100;
        if (animate) {
            track.style.transition = 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        } else {
            track.style.transition = 'none';
        }
        track.style.transform = `translateX(${translateX}%)`;
        
        currentIndex = index;
    }
    
    function nextSlide() {
        const newIndex = (currentIndex + 1) % totalCards;
        updateSlider(newIndex);
    }
    
    function prevSlide() {
        const newIndex = (currentIndex - 1 + totalCards) % totalCards;
        updateSlider(newIndex);
    }
    
    // Navigation buttons
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoSlide();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoSlide();
        });
    }
    
    // Navigation dots
    navDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            updateSlider(index);
            resetAutoSlide();
        });
    });
    
    // Touch/swipe support
    let startX = 0;
    let currentX = 0;
    let isDragging = false;
    
    track.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
        track.style.transition = 'none';
    });
    
    track.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        currentX = e.touches[0].clientX;
        const diff = currentX - startX;
        const translateX = -currentIndex * 100 + (diff / track.offsetWidth) * 100;
        track.style.transform = `translateX(${translateX}%)`;
    });
    
    track.addEventListener('touchend', () => {
        if (!isDragging) return;
        isDragging = false;
        
        const diff = currentX - startX;
        const threshold = 50;
        
        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                prevSlide();
            } else {
                nextSlide();
            }
        } else {
            updateSlider(currentIndex);
        }
        
        resetAutoSlide();
    });
    
    // Mouse drag support
    track.addEventListener('mousedown', (e) => {
        startX = e.clientX;
        isDragging = true;
        track.style.cursor = 'grabbing';
        track.style.transition = 'none';
        e.preventDefault();
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        currentX = e.clientX;
        const diff = currentX - startX;
        const translateX = -currentIndex * 100 + (diff / track.offsetWidth) * 100;
        track.style.transform = `translateX(${translateX}%)`;
    });
    
    document.addEventListener('mouseup', () => {
        if (!isDragging) return;
        isDragging = false;
        track.style.cursor = 'grab';
        
        const diff = currentX - startX;
        const threshold = 50;
        
        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                prevSlide();
            } else {
                nextSlide();
            }
        } else {
            updateSlider(currentIndex);
        }
        
        resetAutoSlide();
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            resetAutoSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            resetAutoSlide();
        }
    });
    
    // Auto-slide functionality
    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            nextSlide();
        }, 6000);
    }
    
    function stopAutoSlide() {
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
            autoSlideInterval = null;
        }
    }
    
    function resetAutoSlide() {
        stopAutoSlide();
        startAutoSlide();
    }
    
    // Pause auto-slide on hover
    const testimonialSection = document.querySelector('.testimonials');
    if (testimonialSection) {
        testimonialSection.addEventListener('mouseenter', stopAutoSlide);
        testimonialSection.addEventListener('mouseleave', startAutoSlide);
    }
    
    // Initialize
    updateSlider(0, false);
    startAutoSlide();
    
    // Intersection Observer for performance
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startAutoSlide();
            } else {
                stopAutoSlide();
            }
        });
    });
    
    if (testimonialSection) {
        observer.observe(testimonialSection);
    }
}

// Contact form handling
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    // Basic validation
    if (!name || !email || !message) {
        showNotification('Please fill in all fields.', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address.', 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
    contactForm.reset();
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show notification
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        ${type === 'success' ? 'background: #10b981;' : 'background: #ef4444;'}
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Counter animation for stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.textContent);
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;
                
                const updateCounter = () => {
                    current += step;
                    if (current < target) {
                        counter.textContent = Math.floor(current) + '+';
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target + '+';
                    }
                };
                
                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// Add hover effects to buttons
function addButtonEffects() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Add parallax effect to hero section
function addParallaxEffect() {
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    // window.addEventListener('scroll', () => {
    //     const scrolled = window.pageYOffset;
    //     const rate = scrolled * -0.5;
        
    //     if (heroContent) {
    //         heroContent.style.transform = `translateY(${rate}px)`;
    //     }
    // });
}

// Handle window resize
function handleResize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    createParticles();
    
    heroCanvas.width = window.innerWidth;
    heroCanvas.height = window.innerHeight;
    createHeroParticles();
}

// Enhanced Team Section Background Animation
function createTeamBackgroundAnimation() {
    const teamSection = document.querySelector('.team');
    if (!teamSection) return;

    // Create additional floating orbs
    const orbContainer = document.createElement('div');
    orbContainer.className = 'team-floating-orbs';
    orbContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
    `;

    // Create 8 floating orbs with different sizes and colors
    for (let i = 0; i < 8; i++) {
        const orb = document.createElement('div');
        const size = Math.random() * 80 + 40; // 40-120px
        const colors = [
            'rgba(99, 102, 241, 0.1)',
            'rgba(139, 92, 246, 0.1)',
            'rgba(236, 72, 153, 0.1)',
            'rgba(245, 158, 11, 0.1)',
            'rgba(34, 197, 94, 0.1)',
            'rgba(168, 85, 247, 0.1)'
        ];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        orb.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, ${color} 0%, transparent 70%);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: floatingOrbs ${15 + Math.random() * 20}s ease-in-out infinite;
            animation-delay: ${Math.random() * 10}s;
            filter: blur(1px);
        `;
        
        orbContainer.appendChild(orb);
    }

    // Create additional particles
    const particleContainer = document.querySelector('.team-particles');
    if (particleContainer) {
        // Add more particles for richer effect
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.className = 'team-particle';
            particle.style.cssText = `
                left: ${Math.random() * 100}%;
                animation-delay: ${Math.random() * -50}s;
                animation-duration: ${20 + Math.random() * 15}s;
                opacity: ${0.2 + Math.random() * 0.3};
                width: ${2 + Math.random() * 4}px;
                height: ${2 + Math.random() * 4}px;
            `;
            particleContainer.appendChild(particle);
        }
    }

    // Insert orb container
    teamSection.insertBefore(orbContainer, teamSection.firstChild);

    // Add mouse interaction effect
    teamSection.addEventListener('mousemove', (e) => {
        const rect = teamSection.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        
        // Create temporary interaction orb
        const interactionOrb = document.createElement('div');
        interactionOrb.style.cssText = `
            position: absolute;
            width: 100px;
            height: 100px;
            background: radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, transparent 70%);
            border-radius: 50%;
            left: ${x}%;
            top: ${y}%;
            transform: translate(-50%, -50%);
            pointer-events: none;
            z-index: 1;
            animation: orbPulse 2s ease-out forwards;
        `;
        
        orbContainer.appendChild(interactionOrb);
        
        // Remove after animation
        setTimeout(() => {
            if (interactionOrb.parentNode) {
                interactionOrb.parentNode.removeChild(interactionOrb);
            }
        }, 2000);
    });
}

// Add orb pulse animation
const orbPulseStyle = document.createElement('style');
orbPulseStyle.textContent = `
    @keyframes orbPulse {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0.8;
        }
        50% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.4;
        }
        100% {
            transform: translate(-50%, -50%) scale(1.5);
            opacity: 0;
        }
    }
`;
document.head.appendChild(orbPulseStyle);

// Initialize team background animation
createTeamBackgroundAnimation();

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    init();
    
    // Initialize ARIA attributes for mobile navigation
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-controls', 'navMenu');
    hamburger.setAttribute('aria-label', 'Toggle navigation menu');
    navMenu.setAttribute('aria-hidden', 'true');
    
    // Event listeners
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', updateMouseFollower);
    
    hamburger.addEventListener('click', toggleMobileMenu);
    contactForm.addEventListener('submit', handleContactForm);
    
    // Smooth scroll for all navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', smoothScroll);
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navbar.contains(e.target) && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            document.body.classList.remove('nav-open');
            
            // Restore scroll position
            const scrollY = document.body.style.top;
            document.body.style.top = '';
            if (scrollY) {
                window.scrollTo(0, parseInt(scrollY || '0') * -1);
            }
            
            // Add ARIA attributes
            hamburger.setAttribute('aria-expanded', 'false');
            navMenu.setAttribute('aria-hidden', 'true');
        }
    });
    
    // Add loading animation
    document.body.classList.add('loaded');
});

// Handle page visibility change
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        cancelAnimationFrame(animationId);
        cancelAnimationFrame(heroAnimationId);
    } else {
        animateParticles();
        animateHeroParticles();
    }
});

// Service worker registration (if sw.js exists)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed: ', err);
            });
    });
}

// Additional utility functions
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle scroll and resize events for better performance
window.addEventListener('scroll', throttle(handleScroll, 16));
window.addEventListener('resize', throttle(handleResize, 100));

// Add touch support for mobile
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchmove', function(e) {
    if (!touchStartX || !touchStartY) return;
    
    const touchEndX = e.touches[0].clientX;
    const touchEndY = e.touches[0].clientY;
    
    const diffX = touchStartX - touchEndX;
    const diffY = touchStartY - touchEndY;
    
    // Close mobile menu on swipe
    if (Math.abs(diffX) > Math.abs(diffY)) {
        if (diffX > 50 && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            document.body.classList.remove('nav-open');
            
            // Restore scroll position
            const scrollY = document.body.style.top;
            document.body.style.top = '';
            if (scrollY) {
                window.scrollTo(0, parseInt(scrollY || '0') * -1);
            }
            
            // Add ARIA attributes
            hamburger.setAttribute('aria-expanded', 'false');
            navMenu.setAttribute('aria-hidden', 'true');
        }
    }
    
    touchStartX = 0;
    touchStartY = 0;
}, { passive: true });


// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Close mobile menu on Escape
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        document.body.classList.remove('nav-open');
        
        // Restore scroll position
        const scrollY = document.body.style.top;
        document.body.style.top = '';
        if (scrollY) {
            window.scrollTo(0, parseInt(scrollY || '0') * -1);
        }
        
        // Add ARIA attributes
        hamburger.setAttribute('aria-expanded', 'false');
        navMenu.setAttribute('aria-hidden', 'true');
        
        // Return focus to hamburger button
        hamburger.focus();
        return;
    }
    
    // Don't interfere with testimonials keyboard navigation
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        return; // Let testimonials handle this
    }
    
    // Navigate with arrow keys (up/down only)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const sections = document.querySelectorAll('section[id]');
        const currentSection = Array.from(sections).find(section => {
            const rect = section.getBoundingClientRect();
            return rect.top <= 100 && rect.bottom >= 100;
        });
        
        if (currentSection) {
            const currentIndex = Array.from(sections).indexOf(currentSection);
            let nextIndex;
            
            if (e.key === 'ArrowDown') {
                nextIndex = Math.min(currentIndex + 1, sections.length - 1);
            } else {
                nextIndex = Math.max(currentIndex - 1, 0);
            }
            
            const nextSection = sections[nextIndex];
            if (nextSection) {
                nextSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }
});

// Performance optimization: Reduce animations on low-end devices
function optimizeForPerformance() {
    const isLowEndDevice = navigator.hardwareConcurrency < 4 || 
                          navigator.deviceMemory < 4;
    
    if (isLowEndDevice) {
        // Reduce particle count
        particles = particles.slice(0, Math.floor(particles.length / 2));
        heroParticles = heroParticles.slice(0, Math.floor(heroParticles.length / 2));
        
        // Disable some effects
        document.body.classList.add('low-performance');
        
        // Add CSS for low performance mode
        const style = document.createElement('style');
        style.textContent = `
            .low-performance * {
                animation-duration: 0.3s !important;
                transition-duration: 0.3s !important;
            }
            .low-performance .floating-element {
                animation: none !important;
            }
            .low-performance #heroParticles {
                display: none !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing...');
    
    // Wait a bit to ensure all elements are properly loaded
    setTimeout(() => {
        // Initialize all components
        init();
        
        // Event listeners
        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', updateMouseFollower);
        
        // Force show services if animation fails
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('animate-in');
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100 + (index * 100));
        });

        // Initialize team card animations
        const teamCards = document.querySelectorAll('.team-card');
        teamCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 200 + (index * 150));
        });

        // Initialize testimonial animations
        const testimonialCards = document.querySelectorAll('.testimonial-card');
        testimonialCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 300 + (index * 100));
        });

        console.log('All animations initialized!');
    }, 100);
});

// Call performance optimization
optimizeForPerformance();

// Initialize navigation highlighting
if (typeof initializeNavigation === 'function') {
    initializeNavigation();
}


// Aboout page js

// About Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initCustomCursor();
    initBackgroundCanvas();
    initHeroParticles(); // Add hero particles
    initMouseFollower(); // Add mouse follower
    initScrollAnimations();
    initCounterAnimation();
    initSmoothScrolling();
    initLoadingAnimations();
});

// Navigation functionality
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 15, 44, 0.98)';
            navbar.style.borderBottom = '1px solid rgba(102, 126, 234, 0.3)';
        } else {
            navbar.style.background = 'rgba(10, 15, 44, 0.95)';
            navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
        }
    });
}

// Custom cursor functionality
function initCustomCursor() {
    const cursor = document.getElementById('customCursor');
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    if (!cursor) return;

    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;

    // Track mouse movement
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Update cursor dot position immediately
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    });

    // Smooth cursor outline animation
    function animateCursorOutline() {
        outlineX += (mouseX - outlineX) * 0.1;
        outlineY += (mouseY - outlineY) * 0.1;

        cursorOutline.style.left = outlineX + 'px';
        cursorOutline.style.top = outlineY + 'px';

        requestAnimationFrame(animateCursorOutline);
    }

    animateCursorOutline();

    // Cursor hover effects
    const hoverElements = document.querySelectorAll('a, button, .team-card, .value-card, .mission-card, .vision-card');
    
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorOutline.style.borderColor = 'rgba(102, 126, 234, 0.8)';
        });

        element.addEventListener('mouseleave', function() {
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorOutline.style.borderColor = 'rgba(102, 126, 234, 0.3)';
        });
    });

    // Hide cursor on mobile
    if (window.innerWidth <= 768) {
        cursor.style.display = 'none';
    }
}

// Background canvas animation
function initBackgroundCanvas() {
    const canvas = document.getElementById('backgroundCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function createParticle() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2 + 1,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            opacity: Math.random() * 0.5 + 0.2
        };
    }

    function initParticles() {
        particles = [];
        const particleCount = Math.floor((canvas.width * canvas.height) / 15000);
        
        for (let i = 0; i < particleCount; i++) {
            particles.push(createParticle());
        }
    }

    function updateParticles() {
        particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;

            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
        });
    }

    function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(102, 126, 234, ${particle.opacity})`;
            ctx.fill();
        });

        // Draw connections
        particles.forEach((particle, i) => {
            particles.slice(i + 1).forEach(otherParticle => {
                const dx = particle.x - otherParticle.x;
                const dy = particle.y - otherParticle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100) {
                    ctx.beginPath();
                    ctx.moveTo(particle.x, particle.y);
                    ctx.lineTo(otherParticle.x, otherParticle.y);
                    ctx.strokeStyle = `rgba(102, 126, 234, ${0.1 * (1 - distance / 100)})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            });
        });
    }

    function animate() {
        updateParticles();
        drawParticles();
        animationId = requestAnimationFrame(animate);
    }

    // Initialize
    resizeCanvas();
    initParticles();
    animate();

    // Handle window resize
    window.addEventListener('resize', function() {
        resizeCanvas();
        initParticles();
    });

    // Pause animation when page is not visible
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            cancelAnimationFrame(animationId);
        } else {
            animate();
        }
    });
}

// Hero Particles Variables
const heroCanvas = document.getElementById('heroParticles');
const heroCtx = heroCanvas ? heroCanvas.getContext('2d') : null;
let heroParticles = [];
let heroAnimationId;
let mouseX = 0;
let mouseY = 0;

// Track mouse position for hero particles
document.addEventListener('mousemove', function(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Hero Particles Functions
function initHeroParticles() {
    const hero = document.querySelector('.about-hero');
    if (!hero || !heroCanvas || !heroCtx) {
        console.log('Hero elements not found, skipping hero particles');
        return;
    }
    
    heroCanvas.width = window.innerWidth;
    heroCanvas.height = window.innerHeight;
    
    createHeroParticles();
    animateHeroParticles();
    
    // Handle resize
    window.addEventListener('resize', function() {
        heroCanvas.width = window.innerWidth;
        heroCanvas.height = window.innerHeight;
        createHeroParticles();
    });
}

function createHeroParticles() {
    heroParticles = [];
    const numParticles = Math.min(80, Math.floor(window.innerWidth / 20));
    
    for (let i = 0; i < numParticles; i++) {
        heroParticles.push({
            x: Math.random() * heroCanvas.width,
            y: Math.random() * heroCanvas.height,
            vx: (Math.random() - 0.5) * 1,
            vy: (Math.random() - 0.5) * 1,
            radius: Math.random() * 3 + 1,
            opacity: Math.random() * 0.8 + 0.2,
            color: Math.random() > 0.5 ? '#6366f1' : '#8b5cf6'
        });
    }
}

function animateHeroParticles() {
    heroCtx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
    
    // Update and draw particles
    heroParticles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Wrap around screen
        if (particle.x < 0) particle.x = heroCanvas.width;
        if (particle.x > heroCanvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = heroCanvas.height;
        if (particle.y > heroCanvas.height) particle.y = 0;
        
        // Draw particle
        heroCtx.beginPath();
        heroCtx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        heroCtx.fillStyle = particle.color + Math.floor(particle.opacity * 255).toString(16).padStart(2, '0');
        heroCtx.fill();
    });
    
    // Draw connections between particles
    drawHeroConnections();
    
    // Mouse interaction
    if (mouseX && mouseY) {
        drawMouseHeroConnections();
    }
    
    heroAnimationId = requestAnimationFrame(animateHeroParticles);
}

function drawHeroConnections() {
    for (let i = 0; i < heroParticles.length; i++) {
        for (let j = i + 1; j < heroParticles.length; j++) {
            const dx = heroParticles[i].x - heroParticles[j].x;
            const dy = heroParticles[i].y - heroParticles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 120) {
                const opacity = (120 - distance) / 120 * 0.5;
                heroCtx.beginPath();
                heroCtx.moveTo(heroParticles[i].x, heroParticles[i].y);
                heroCtx.lineTo(heroParticles[j].x, heroParticles[j].y);
                heroCtx.strokeStyle = `rgba(99, 102, 241, ${opacity})`;
                heroCtx.lineWidth = 1;
                heroCtx.stroke();
            }
        }
    }
}

function drawMouseHeroConnections() {
    // Only show connections in hero area
    if (mouseY > window.innerHeight * 0.8) return;
    
    heroParticles.forEach(particle => {
        const dx = mouseX - particle.x;
        const dy = mouseY - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 150) {
            const opacity = (150 - distance) / 150 * 0.8;
            heroCtx.beginPath();
            heroCtx.moveTo(particle.x, particle.y);
            heroCtx.lineTo(mouseX, mouseY);
            heroCtx.strokeStyle = `rgba(139, 92, 246, ${opacity})`;
            heroCtx.lineWidth = 2;
            heroCtx.stroke();
        }
    });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe all sections and cards
    const animatedElements = document.querySelectorAll(
        '.story-content, .mission-card, .vision-card, .value-card, .team-card, .cta-content'
    );

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Counter animation
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 2000; // 2 seconds
                const step = target / (duration / 16); // 60 FPS
                let current = 0;

                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        counter.textContent = target + '+';
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current);
                    }
                }, 16);

                counterObserver.unobserve(counter);
            }
        });
    }, {
        threshold: 0.5
    });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Loading animations
function initLoadingAnimations() {
    const loadingElements = document.querySelectorAll('.loading');
    
    // Add loaded class with staggered delays
    loadingElements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add('loaded');
        }, index * 200);
    });
}

// Parallax effect for hero section
function initParallaxEffect() {
    const heroSection = document.querySelector('.about-hero');
    if (!heroSection) return;

    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        heroSection.style.transform = `translateY(${rate}px)`;
    });
}

// Add scroll-triggered animations
function initScrollTriggerAnimations() {
    const scrollTriggerElements = document.querySelectorAll(
        '.story-text, .story-image, .mission-card, .vision-card, .value-card, .team-card'
    );

    const scrollObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.2
    });

    scrollTriggerElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        scrollObserver.observe(element);
    });
}

// Initialize additional animations
document.addEventListener('DOMContentLoaded', function() {
    initParallaxEffect();
    initScrollTriggerAnimations();
});

// Mouse follower functionality
function initMouseFollower() {
    const mouseFollower = document.getElementById('mouseFollower');
    if (!mouseFollower) return;
    
    window.addEventListener('mousemove', function(e) {
        mouseFollower.style.left = e.clientX + 'px';
        mouseFollower.style.top = e.clientY + 'px';
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Performance optimization
function optimizePerformance() {
    // Debounce scroll events
    const debouncedScroll = debounce(function() {
        // Scroll-related updates
    }, 10);

    window.addEventListener('scroll', debouncedScroll);

    // Optimize resize events
    const debouncedResize = debounce(function() {
        // Resize-related updates
    }, 250);

    window.addEventListener('resize', debouncedResize);
}

// Initialize performance optimizations
optimizePerformance();

// Handle page visibility changes
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Pause animations when page is hidden
        document.body.classList.add('paused');
    } else {
        // Resume animations when page is visible
        document.body.classList.remove('paused');
    }
});

// Add CSS class for paused state
const style = document.createElement('style');
style.textContent = `
    .paused * {
        animation-play-state: paused !important;
    }
`;
document.head.appendChild(style);

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
});

// Console welcome message
console.log('%c Welcome to Our About Page! ', 'background: linear-gradient(45deg, #667eea, #764ba2); color: white; padding: 10px; border-radius: 5px; font-size: 16px; font-weight: bold;');
console.log('%c Built with â¤ï¸ by GeniusMindZone ', 'background: #0a0f2c; color: #667eea; padding: 5px; border-radius: 3px; font-size: 14px;');

// Initialize navigation highlighting
if (typeof initializeNavigation === 'function') {
    initializeNavigation();
}


// faq js service page
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
      // Close all items before opening the clicked one
      faqItems.forEach((i) => {
        if (i !== item) {
          i.classList.remove("active");
          i.querySelector(".faq-answer").classList.remove("active");
        }
      });

      // Toggle current item
      item.classList.toggle("active");
      item.querySelector(".faq-answer").classList.toggle("active");
    });
  });

//   contact page js
class ContactParticleSystem {
    constructor() {
        this.canvas = document.getElementById('backgroundCanvas');
        this.ctx = this.canvas?.getContext('2d');
        this.particles = [];
        this.particleCount = 60;
        this.connectionDistance = 120;
        this.mouse = { x: 0, y: 0 };
        
        if (this.canvas && this.ctx) {
            this.init();
            this.createParticles();
            this.animate();
            this.handleEvents();
        }
    }
    
    init() {
        this.resizeCanvas();
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.zIndex = '-1';
        this.canvas.style.pointerEvents = 'none';
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.8,
                vy: (Math.random() - 0.5) * 0.8,
                size: Math.random() * 3 + 1,
                opacity: Math.random() * 0.6 + 0.2,
                color: this.getRandomColor(),
                trail: []
            });
        }
    }
    
    getRandomColor() {
        const colors = [
            { h: 240, s: 70, l: 60 }, // Blue
            { h: 260, s: 70, l: 65 }, // Purple
            { h: 220, s: 70, l: 55 }, // Deep Blue
            { h: 280, s: 60, l: 70 }  // Light Purple
        ];
        const color = colors[Math.floor(Math.random() * colors.length)];
        return `hsl(${color.h}, ${color.s}%, ${color.l}%)`;
    }
    
    updateParticles() {
        this.particles.forEach((particle, index) => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Mouse interaction
            const dx = this.mouse.x - particle.x;
            const dy = this.mouse.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
                const force = (100 - distance) / 100;
                particle.vx += (dx / distance) * force * 0.2;
                particle.vy += (dy / distance) * force * 0.2;
            }
            
            // Wrap around edges with fade effect
            if (particle.x < -50) particle.x = this.canvas.width + 50;
            if (particle.x > this.canvas.width + 50) particle.x = -50;
            if (particle.y < -50) particle.y = this.canvas.height + 50;
            if (particle.y > this.canvas.height + 50) particle.y = -50;
            
            // Damping
            particle.vx *= 0.995;
            particle.vy *= 0.995;
            
            // Pulsing effect
            const time = Date.now() * 0.001;
            particle.opacity = 0.3 + Math.sin(time + index * 0.5) * 0.3;
            
            // Trail effect
            particle.trail.unshift({ x: particle.x, y: particle.y });
            if (particle.trail.length > 5) {
                particle.trail.pop();
            }
        });
    }
    
    drawParticles() {
        this.particles.forEach((particle, index) => {
            // Draw trail
            particle.trail.forEach((point, trailIndex) => {
                const trailOpacity = particle.opacity * (1 - trailIndex / particle.trail.length);
                const trailSize = particle.size * (1 - trailIndex / particle.trail.length);
                
                this.ctx.beginPath();
                this.ctx.arc(point.x, point.y, trailSize, 0, Math.PI * 2);
                this.ctx.fillStyle = particle.color.replace('60%)', `${trailOpacity * 30}%)`);
                this.ctx.fill();
            });
            
            // Draw main particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = particle.color.replace('60%)', `${particle.opacity * 60}%)`);
            this.ctx.fill();
            
            // Add glow effect
            this.ctx.shadowBlur = 15;
            this.ctx.shadowColor = particle.color;
            this.ctx.fill();
            this.ctx.shadowBlur = 0;
            
            // Add sparkle effect for some particles
            if (index % 10 === 0) {
                const sparkleSize = particle.size * 2;
                this.ctx.beginPath();
                this.ctx.arc(particle.x, particle.y, sparkleSize, 0, Math.PI * 2);
                this.ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity * 0.3})`;
                this.ctx.fill();
            }
        });
    }
    
    drawConnections() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < this.connectionDistance) {
                    const opacity = (1 - distance / this.connectionDistance) * 0.3;
                    
                    // Gradient line
                    const gradient = this.ctx.createLinearGradient(
                        this.particles[i].x, this.particles[i].y,
                        this.particles[j].x, this.particles[j].y
                    );
                    gradient.addColorStop(0, `rgba(102, 126, 234, ${opacity})`);
                    gradient.addColorStop(0.5, `rgba(118, 75, 162, ${opacity * 1.5})`);
                    gradient.addColorStop(1, `rgba(102, 126, 234, ${opacity})`);
                    
                    this.ctx.beginPath();
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.strokeStyle = gradient;
                    this.ctx.lineWidth = 1.5;
                    this.ctx.stroke();
                }
            }
        }
    }
    
    drawWaveBackground() {
        const time = Date.now() * 0.001;
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        
        // Animated gradient background
        gradient.addColorStop(0, `hsl(240, 40%, ${8 + Math.sin(time * 0.5) * 2}%)`);
        gradient.addColorStop(0.5, `hsl(250, 45%, ${6 + Math.sin(time * 0.3) * 1}%)`);
        gradient.addColorStop(1, `hsl(230, 35%, ${4 + Math.sin(time * 0.7) * 1}%)`);
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Floating shapes
        for (let i = 0; i < 3; i++) {
            const x = this.canvas.width * 0.2 + Math.sin(time * 0.5 + i) * 100;
            const y = this.canvas.height * 0.3 + Math.cos(time * 0.3 + i) * 80;
            const size = 100 + Math.sin(time + i) * 20;
            
            const shapeGradient = this.ctx.createRadialGradient(x, y, 0, x, y, size);
            shapeGradient.addColorStop(0, 'rgba(102, 126, 234, 0.1)');
            shapeGradient.addColorStop(1, 'rgba(102, 126, 234, 0)');
            
            this.ctx.beginPath();
            this.ctx.arc(x, y, size, 0, Math.PI * 2);
            this.ctx.fillStyle = shapeGradient;
            this.ctx.fill();
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.drawWaveBackground();
        this.updateParticles();
        this.drawConnections();
        this.drawParticles();
        
        requestAnimationFrame(() => this.animate());
    }
    
    handleEvents() {
        // Mouse tracking
        document.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
        
        // Resize handling
        window.addEventListener('resize', () => {
            this.resizeCanvas();
            this.createParticles();
        });
        
        // Page visibility
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                // Pause animation when page is hidden
                this.particleCount = 20;
            } else {
                // Resume full animation
                this.particleCount = 60;
                this.createParticles();
            }
        });
    }
}

// Custom Cursor with Enhanced Effects
class ContactCustomCursor {
    constructor() {
        this.cursor = document.getElementById('customCursor');
        this.dot = this.cursor?.querySelector('.cursor-dot');
        this.outline = this.cursor?.querySelector('.cursor-outline');
        this.mouseX = 0;
        this.mouseY = 0;
        this.outlineX = 0;
        this.outlineY = 0;
        
        if (this.cursor && this.dot && this.outline) {
            this.init();
        }
    }
    
    init() {
        // Mouse movement tracking
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
            
            this.dot.style.left = this.mouseX + 'px';
            this.dot.style.top = this.mouseY + 'px';
        });
        
        // Smooth outline animation
        this.animateOutline();
        
        // Enhanced hover effects
        this.setupHoverEffects();
    }
    
    animateOutline() {
        this.outlineX += (this.mouseX - this.outlineX) * 0.15;
        this.outlineY += (this.mouseY - this.outlineY) * 0.15;
        
        this.outline.style.left = this.outlineX + 'px';
        this.outline.style.top = this.outlineY + 'px';
        
        requestAnimationFrame(() => this.animateOutline());
    }
    
    setupHoverEffects() {
        const interactiveElements = document.querySelectorAll(
            'a, button, input, textarea, .submit-btn, .nav-link, .contact-details li, .stat'
        );
        
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.outline.style.transform = 'translate(-50%, -50%) scale(2.5)';
                this.outline.style.borderColor = 'rgba(102, 126, 234, 0.8)';
                this.outline.style.borderWidth = '3px';
                this.dot.style.background = '#667eea';
                this.dot.style.transform = 'translate(-50%, -50%) scale(1.5)';
            });
            
            el.addEventListener('mouseleave', () => {
                this.outline.style.transform = 'translate(-50%, -50%) scale(1)';
                this.outline.style.borderColor = 'rgba(102, 126, 234, 0.3)';
                this.outline.style.borderWidth = '2px';
                this.dot.style.background = '#667eea';
                this.dot.style.transform = 'translate(-50%, -50%) scale(1)';
            });
        });
                // Special effect for form inputs
        const formInputs = document.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.addEventListener('focus', () => {
                this.outline.style.borderColor = 'rgba(118, 75, 162, 0.8)';
                this.dot.style.background = '#764ba2';
            });
            
            input.addEventListener('blur', () => {
                this.outline.style.borderColor = 'rgba(102, 126, 234, 0.3)';
                this.dot.style.background = '#667eea';
            });
        });
    }
}

// project js starte here
// ================== PROJECTS PAGE JS ==================
document.addEventListener("DOMContentLoaded", () => {
  const filterBtns = document.querySelectorAll(".tf-projects__filter-btn");
  const projectCards = document.querySelectorAll(".tf-projects__card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Active class update
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // Category filter
      const category = btn.getAttribute("data-filter");

      projectCards.forEach((card) => {
        if (category === "all" || card.dataset.category === category) {
          card.style.display = "block";
          setTimeout(() => {
            card.classList.add("fade-in");
          }, 50);
        } else {
          card.classList.remove("fade-in");
          setTimeout(() => {
            card.style.display = "none";
          }, 300); // wait for fade-out
        }
      });
    });
  });
});


// project end
const cards = document.querySelectorAll(".custom-testimonial-card");
let current = 1; // middle card

function updateCards() {
  cards.forEach((card, i) => {
    card.classList.remove("custom-left-card", "custom-center-card", "custom-right-card");
  });

  const left = (current - 1 + cards.length) % cards.length;
  const right = (current + 1) % cards.length;

  cards[left].classList.add("custom-left-card");
  cards[current].classList.add("custom-center-card");
  cards[right].classList.add("custom-right-card");
}

document.querySelector(".custom-prev-btn").addEventListener("click", () => {
  current = (current - 1 + cards.length) % cards.length;
  updateCards();
});

document.querySelector(".custom-next-btn").addEventListener("click", () => {
  current = (current + 1) % cards.length;
  updateCards();
});

// initial setup
updateCards();
// erp
document.addEventListener("DOMContentLoaded", function () {
  const filterBtns = document.querySelectorAll(".tf-projects__filter-btn");
  const projectCards = document.querySelectorAll(".tf-projects__card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const filter = this.getAttribute("data-filter");

      filterBtns.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");

        if (filter === "all") {
          // show all except ERP
          if (category === "erp") {
            card.style.display = "none";
          } else {
            card.style.display = "block";
          }
        } else if (filter === category) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
});

