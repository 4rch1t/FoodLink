// Landing page specific JavaScript functionality

// Initialize landing page
document.addEventListener('DOMContentLoaded', function() {
    if (document.body.classList.contains('landing-page') || window.location.pathname === '/' || window.location.pathname.endsWith('index.html')) {
        initializeLandingPage();
    }
});

function initializeLandingPage() {
    setupHeroAnimations();
    setupFeatureAnimations();
    setupImpactAnimations();
    setupScrollEffects();
    setupParticleAnimation();
}

// Setup hero section animations
function setupHeroAnimations() {
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroButtons = document.querySelector('.hero-buttons');
    const heroStats = document.querySelector('.hero-stats');
    
    // Animate title lines
    if (heroTitle) {
        const titleLines = heroTitle.querySelectorAll('.title-line');
        titleLines.forEach((line, index) => {
            line.style.opacity = '0';
            line.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                line.style.transition = 'all 0.8s ease-out';
                line.style.opacity = '1';
                line.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }
    
    // Animate subtitle
    if (heroSubtitle) {
        setTimeout(() => {
            heroSubtitle.style.transition = 'all 0.8s ease-out 0.3s';
            heroSubtitle.style.opacity = '1';
            heroSubtitle.style.transform = 'translateY(0)';
        }, 600);
    }
    
    // Animate buttons
    if (heroButtons) {
        setTimeout(() => {
            heroButtons.style.transition = 'all 0.8s ease-out 0.6s';
            heroButtons.style.opacity = '1';
            heroButtons.style.transform = 'translateY(0)';
        }, 900);
    }
    
    // Animate stats
    if (heroStats) {
        setTimeout(() => {
            heroStats.style.transition = 'all 0.8s ease-out 0.9s';
            heroStats.style.opacity = '1';
            heroStats.style.transform = 'translateY(0)';
            
            // Animate individual stat numbers
            const statNumbers = heroStats.querySelectorAll('.stat-number[data-target]');
            statNumbers.forEach((counter, index) => {
                setTimeout(() => {
                    animateCounter(counter);
                }, 1200 + (index * 200));
            });
        }, 900);
    }
}

// Setup feature cards animations
function setupFeatureAnimations() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, parseInt(delay));
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    featureCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
}

// Setup impact section animations
function setupImpactAnimations() {
    const impactCards = document.querySelectorAll('.impact-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideUp 0.6s ease-out forwards';
                
                // Animate impact numbers
                const impactNumber = entry.target.querySelector('.impact-number[data-target]');
                if (impactNumber) {
                    setTimeout(() => {
                        animateCounter(impactNumber);
                    }, 300);
                }
            }
        });
    }, {
        threshold: 0.1
    });
    
    impactCards.forEach(card => {
        observer.observe(card);
    });
}

// Setup scroll effects
function setupScrollEffects() {
    let lastScrollY = window.scrollY;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', throttle(() => {
        const currentScrollY = window.scrollY;
        
        // Navbar background on scroll
        if (currentScrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.backdropFilter = 'blur(20px)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        }
        
        // Parallax effect for hero section
        const hero = document.querySelector('.hero');
        if (hero && currentScrollY < window.innerHeight) {
            const parallaxSpeed = 0.5;
            hero.style.transform = `translateY(${currentScrollY * parallaxSpeed}px)`;
        }
        
        lastScrollY = currentScrollY;
    }, 16));
}

// Setup particle animation
function setupParticleAnimation() {
    const particleContainer = document.querySelector('.hero-particles');
    if (!particleContainer) return;
    
    // Create floating particles
    for (let i = 0; i < 20; i++) {
        createParticle(particleContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'floating-particle';
    
    // Random properties
    const size = Math.random() * 4 + 2;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 5;
    
    particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: rgba(76, 175, 80, ${Math.random() * 0.5 + 0.2});
        border-radius: 50%;
        left: ${x}%;
        top: ${y}%;
        animation: float ${duration}s linear infinite;
        animation-delay: ${delay}s;
        pointer-events: none;
    `;
    
    container.appendChild(particle);
}

// Animate counter with easing
function animateCounter(element) {
    const target = parseFloat(element.dataset.target);
    const duration = 2000;
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (ease-out)
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const current = target * easedProgress;
        
        // Format number based on target
        if (target >= 1000) {
            element.textContent = Math.floor(current).toLocaleString();
        } else if (target < 1) {
            element.textContent = current.toFixed(1);
        } else {
            element.textContent = Math.floor(current);
        }
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString();
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// Add floating particle animation CSS
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes float {
        0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
        }
    }
    
    .floating-particle {
        will-change: transform, opacity;
    }
    
    .hero-title .title-line {
        opacity: 0;
        transform: translateY(30px);
    }
    
    .hero-subtitle {
        opacity: 0;
        transform: translateY(20px);
    }
    
    .hero-buttons {
        opacity: 0;
        transform: translateY(20px);
    }
    
    .hero-stats {
        opacity: 0;
        transform: translateY(20px);
    }
`;
document.head.appendChild(particleStyle);

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeLandingPage);
} else {
    initializeLandingPage();
}
