// Red Bull Career Hub - Vanilla JavaScript Implementation

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all animations and interactions
    initParticleSystem();
    initMouseLightEffect();
    initScrollAnimations();
    initBackgroundAnimations();
    initLocationCards();
    initFormInteractions();
    initSmoothScrolling();
});

// Particle System for Energy Effects
function initParticleSystem() {
    const particlesContainer = document.getElementById('particles-container');
    const particleCount = 15;

    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer, i);
    }
}

function createParticle(container, index) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random initial position
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    const size = Math.random() * 4 + 2;
    const opacity = Math.random() * 0.7 + 0.3;
    
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.opacity = opacity;
    particle.style.animationDelay = (index * 0.2) + 's';
    particle.style.animationDuration = (3 + Math.random() * 2) + 's';
    
    container.appendChild(particle);
}

// Mouse Light Effect
function initMouseLightEffect() {
    const mouseLight = document.getElementById('mouse-light');
    
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;
        
        mouseLight.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(239, 68, 68, 0.1), transparent 40%)`;
    });
}

// Scroll Animations and Intersection Observer
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Special handling for staggered animations
                if (entry.target.classList.contains('location-card')) {
                    const delay = parseInt(entry.target.dataset.index) * 50;
                    entry.target.style.animationDelay = delay + 'ms';
                }
                
                if (entry.target.classList.contains('value-card')) {
                    const delay = parseInt(entry.target.dataset.index) * 200;
                    entry.target.style.animationDelay = delay + 'ms';
                }
            }
        });
    }, observerOptions);

    // Observe all animated elements
    const animatedElements = document.querySelectorAll('.location-card, .value-card');
    animatedElements.forEach(el => observer.observe(el));
}

// Background Animations
function initBackgroundAnimations() {
    // Create background circles for jobs section
    const backgroundCircles = document.querySelector('.background-circles');
    if (backgroundCircles) {
        for (let i = 0; i < 8; i++) {
            const circle = document.createElement('div');
            circle.className = 'background-circle';
            circle.style.left = Math.random() * 100 + '%';
            circle.style.top = Math.random() * 100 + '%';
            circle.style.width = (Math.random() * 80 + 40) + 'px';
            circle.style.height = circle.style.width;
            circle.style.animationDelay = (i * 1.25) + 's';
            circle.style.animationDuration = (10 + i * 2) + 's';
            backgroundCircles.appendChild(circle);
        }
    }

    // Create energy orbs for values section
    const energyOrbs = document.getElementById('energy-orbs');
    if (energyOrbs) {
        for (let i = 0; i < 12; i++) {
            const orb = document.createElement('div');
            orb.className = 'energy-orb';
            orb.style.left = Math.random() * 100 + '%';
            orb.style.top = Math.random() * 100 + '%';
            orb.style.animationDelay = Math.random() * 2 + 's';
            orb.style.animationDuration = (8 + Math.random() * 4) + 's';
            energyOrbs.appendChild(orb);
        }
    }
}

// Location Cards Generation
function initLocationCards() {
    const locations = [
        { country: 'Austria', title: 'Red Bull Global Headquarters', flag: '🇦🇹' },
        { country: 'Austria', title: 'Red Bull Austria', flag: '🇦🇹' },
        { country: 'Germany', title: 'Red Bull Germany', flag: '🇩🇪' },
        { country: 'Switzerland', title: 'Red Bull Switzerland', flag: '🇨🇭' },
        { country: 'France', title: 'Red Bull France', flag: '🇫🇷' },
        { country: 'United Kingdom', title: 'Red Bull UK', flag: '🇬🇧' },
        { country: 'Italy', title: 'Red Bull Italy', flag: '🇮🇹' },
        { country: 'Spain', title: 'Red Bull Spain', flag: '🇪🇸' },
        { country: 'Netherlands', title: 'Red Bull Netherlands', flag: '🇳🇱' },
        { country: 'United States', title: 'Red Bull North America', flag: '🇺🇸' },
        { country: 'Canada', title: 'Red Bull Canada', flag: '🇨🇦' },
        { country: 'Brazil', title: 'Red Bull Brazil', flag: '🇧🇷' },
        { country: 'Japan', title: 'Red Bull Japan', flag: '🇯🇵' },
        { country: 'Australia', title: 'Red Bull Australia', flag: '🇦🇺' },
    ];

    const locationsGrid = document.getElementById('locations-grid');
    if (locationsGrid) {
        locations.forEach((location, index) => {
            const card = document.createElement('div');
            card.className = 'location-card';
            card.dataset.index = index;
            card.style.animationDelay = (index * 0.05) + 's';
            
            card.innerHTML = `
                <div class="location-flag" style="animation-delay: ${index * 0.5}s">${location.flag}</div>
                <h3 class="location-country">${location.country}</h3>
                <p class="location-title">${location.title}</p>
                <div class="location-border"></div>
            `;
            
            // Add hover effects
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.05) rotateY(10deg)';
                card.style.boxShadow = '0 10px 40px rgba(239,68,68,0.3)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1) rotateY(0)';
                card.style.boxShadow = 'none';
            });
            
            locationsGrid.appendChild(card);
        });
    }
}

// Form Interactions
function initFormInteractions() {
    const form = document.querySelector('.energy-form');
    const inputs = document.querySelectorAll('.form-input');
    
    // Form submission
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            
            if (email && phone) {
                // Create success animation
                showSuccessMessage('🚀 Application submitted successfully! Welcome to the Red Bull energy network!');
            } else {
                showErrorMessage('Please fill in all fields to fuel your career!');
            }
        });
    }

    // Input focus effects
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', () => {
            input.parentElement.style.transform = 'scale(1)';
        });
    });

    // Button hover effects
    const buttons = document.querySelectorAll('.card-button, .facebook-btn, .submit-btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            const shine = button.querySelector('.button-shine');
            if (shine) {
                shine.style.left = '100%';
            }
        });
        
        button.addEventListener('mouseleave', () => {
            const shine = button.querySelector('.button-shine');
            if (shine) {
                shine.style.left = '-100%';
            }
        });
    });
}

// Success and Error Messages
function showSuccessMessage(message) {
    showMessage(message, 'success');
}

function showErrorMessage(message) {
    showMessage(message, 'error');
}

function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 2rem;
        border-radius: 8px;
        color: white;
        font-weight: bold;
        z-index: 1000;
        animation: messageSlide 0.5s ease forwards;
        background: ${type === 'success' ? 'linear-gradient(45deg, #ef4444, #eab308)' : 'linear-gradient(45deg, #dc2626, #991b1b)'};
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes messageSlide {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes messageFade {
            from { opacity: 1; }
            to { opacity: 0; transform: translateX(100%); }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(messageDiv);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'messageFade 0.5s ease forwards';
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 500);
    }, 5000);
}

// Smooth Scrolling for Navigation
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Advanced Animation Effects
class AnimationController {
    constructor() {
        this.init();
    }

    init() {
        this.initParallax();
        this.initTextAnimations();
        this.initCardHoverEffects();
    }

    initParallax() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.hero-video');
            
            parallaxElements.forEach(element => {
                const speed = 0.5;
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    }

    initTextAnimations() {
        // Gradient text animations
        const gradientTexts = document.querySelectorAll('.gradient-text');
        gradientTexts.forEach(text => {
            setInterval(() => {
                text.style.backgroundPosition = Math.random() * 200 + '% ' + Math.random() * 200 + '%';
            }, 3000);
        });
    }

    initCardHoverEffects() {
        const cards = document.querySelectorAll('.value-card');
        
        cards.forEach((card, index) => {
            card.addEventListener('mouseenter', () => {
                // Add 3D tilt effect
                card.style.transform = 'translateY(-20px) scale(1.05) rotateY(5deg)';
                card.style.boxShadow = '0 20px 60px rgba(239,68,68,0.3)';
                
                // Activate pulse effect
                const pulse = card.querySelector('.card-pulse');
                if (pulse) {
                    pulse.style.opacity = '1';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1) rotateY(0)';
                card.style.boxShadow = 'none';
                
                // Deactivate pulse effect
                const pulse = card.querySelector('.card-pulse');
                if (pulse) {
                    pulse.style.opacity = '0';
                }
            });

            // Add 3D mouse movement effect
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `translateY(-20px) scale(1.05) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });
        });
    }
}

// Performance Optimization
class PerformanceOptimizer {
    constructor() {
        this.throttle = this.throttle.bind(this);
        this.debounce = this.debounce.bind(this);
        this.init();
    }

    init() {
        // Throttle scroll events
        window.addEventListener('scroll', this.throttle(this.handleScroll, 16));
        
        // Debounce resize events
        window.addEventListener('resize', this.debounce(this.handleResize, 250));
    }

    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    debounce(func, delay) {
        let timeoutId;
        return function() {
            const context = this;
            const args = arguments;
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func.apply(context, args), delay);
        };
    }

    handleScroll() {
        // Optimize scroll-based animations
        requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            
            // Update parallax elements efficiently
            const parallaxElements = document.querySelectorAll('[data-parallax]');
            parallaxElements.forEach(element => {
                const speed = parseFloat(element.dataset.parallax) || 0.5;
                element.style.transform = `translate3d(0, ${scrolled * speed}px, 0)`;
            });
        });
    }

    handleResize() {
        // Recalculate particle positions on resize
        const particles = document.querySelectorAll('.particle');
        particles.forEach(particle => {
            particle.style.left = Math.random() * window.innerWidth + 'px';
            particle.style.top = Math.random() * window.innerHeight + 'px';
        });
    }
}

// Initialize advanced controllers
const animationController = new AnimationController();
const performanceOptimizer = new PerformanceOptimizer();

// Easter Eggs and Special Effects
function initEasterEggs() {
    let konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // Up Up Down Down Left Right Left Right B A
    let userInput = [];

    document.addEventListener('keydown', (e) => {
        userInput.push(e.keyCode);
        
        if (userInput.length > konamiCode.length) {
            userInput.shift();
        }
        
        if (JSON.stringify(userInput) === JSON.stringify(konamiCode)) {
            activateEnergyMode();
        }
    });

    // Double-click logo for special effect
    const logos = document.querySelectorAll('.logo');
    logos.forEach(logo => {
        logo.addEventListener('dblclick', () => {
            createEnergyBurst(logo);
        });
    });
}

function activateEnergyMode() {
    document.body.style.animation = 'energyMode 2s ease-in-out';
    showSuccessMessage('⚡ ENERGY MODE ACTIVATED! ⚡ Red Bull gives you wings! 🚀');
    
    // Add energy mode CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes energyMode {
            0%, 100% { filter: hue-rotate(0deg); }
            25% { filter: hue-rotate(90deg) brightness(1.2); }
            50% { filter: hue-rotate(180deg) brightness(1.5); }
            75% { filter: hue-rotate(270deg) brightness(1.2); }
        }
    `;
    document.head.appendChild(style);
}

function createEnergyBurst(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 20; i++) {
        const burst = document.createElement('div');
        burst.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: linear-gradient(45deg, #ef4444, #eab308);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            left: ${centerX}px;
            top: ${centerY}px;
        `;
        
        const angle = (Math.PI * 2 * i) / 20;
        const velocity = 100 + Math.random() * 100;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        document.body.appendChild(burst);
        
        let x = 0, y = 0;
        const animate = () => {
            x += vx * 0.02;
            y += vy * 0.02;
            vy += 2; // gravity
            
            burst.style.transform = `translate(${x}px, ${y}px)`;
            burst.style.opacity = Math.max(0, 1 - Math.abs(y) / 300);
            
            if (burst.style.opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                burst.remove();
            }
        };
        
        requestAnimationFrame(animate);
    }
}

// Initialize easter eggs after page load
setTimeout(initEasterEggs, 1000);

// Export functions for global access
window.RedBullCareerHub = {
    showSuccessMessage,
    showErrorMessage,
    activateEnergyMode,
    createEnergyBurst
};