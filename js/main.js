// Main JavaScript functionality for FoodLink

// Global variables
let currentUser = null;
let currentSection = 'overview';
let animatedCounters = new Set();

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    setupAnimations();
});

// Initialize the application
function initializeApp() {
    // Check if user is logged in
    const currentUser = window.Auth ? window.Auth.getCurrentUser() : null;
    if (currentUser) {
        // User is logged in, redirect to appropriate dashboard
        window.Auth.redirectToDashboard(currentUser.userType);
    } else {
        showLandingPage();
    }
}

// Show landing page
function showLandingPage() {
    // Landing page is already loaded
    setupLandingPageAnimations();
}

// Setup event listeners
function setupEventListeners() {
    // Modal controls
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('close') || e.target.classList.contains('modal')) {
            const modal = e.target.closest('.modal');
            if (modal) {
                closeModal(modal.id);
            }
        }
    });

    // User type selector
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('user-type-btn')) {
            const container = e.target.closest('.user-type-selector');
            if (container) {
                container.querySelectorAll('.user-type-btn').forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');
            }
        }
    });

    // Smooth scrolling for navigation links
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('nav-link') && e.target.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const targetId = e.target.getAttribute('href').substring(1);
            scrollToSection(targetId);
        }
    });

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
}

// Setup animations
function setupAnimations() {
    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                // Animate counters
                if (entry.target.classList.contains('stat-number') || 
                    entry.target.classList.contains('impact-number')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe elements that should animate
    document.querySelectorAll('.feature-card, .impact-card, .stat-number, .impact-number').forEach(el => {
        observer.observe(el);
    });
}

// Setup landing page specific animations
function setupLandingPageAnimations() {
    // Animate hero elements
    setTimeout(() => {
        document.querySelector('.hero-text')?.classList.add('animate');
    }, 100);
    
    setTimeout(() => {
        document.querySelector('.hero-visual')?.classList.add('animate');
    }, 300);

    // Animate stats on load
    setTimeout(() => {
        document.querySelectorAll('.stat-number[data-target]').forEach(counter => {
            animateCounter(counter);
        });
    }, 1000);
}

// Animate counter numbers
function animateCounter(element) {
    if (animatedCounters.has(element)) return;
    
    animatedCounters.add(element);
    const target = parseInt(element.dataset.target);
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        // Format number based on target
        if (target >= 1000) {
            element.textContent = Math.floor(current).toLocaleString();
        } else if (target < 1) {
            element.textContent = current.toFixed(1);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Show modal
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Focus first input
        const firstInput = modal.querySelector('input, select, textarea');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 100);
        }
    }
}

// Close modal
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

// Show login modal
function showLoginModal() {
    showModal('loginModal');
}

// Show signup modal
function showSignupModal() {
    showModal('signupModal');
}

// Login function
function login() {
    const userType = document.querySelector('.user-type-selector .user-type-btn.active').dataset.type;
    
    // Simulate login process
    showLoadingState();
    
    setTimeout(() => {
        localStorage.setItem('foodlink_user_type', userType);
        closeModal('loginModal');
        
        // Redirect to appropriate dashboard
        showDashboard(userType);
    }, 1500);
}

// Signup function
function signup() {
    const userType = document.querySelector('.user-type-selector .user-type-btn.active').dataset.type;
    
    // Simulate signup process
    showLoadingState();
    
    setTimeout(() => {
        localStorage.setItem('foodlink_user_type', userType);
        closeModal('signupModal');
        
        // Show success message
        showSuccessMessage('Account created successfully! Welcome to FoodLink.');
        
        // Redirect to appropriate dashboard
        setTimeout(() => {
            showDashboard(userType);
        }, 2000);
    }, 1500);
}

// Logout function
function logout() {
    // Show confirmation
    if (confirm('Are you sure you want to logout?')) {
        // Clear user session
        if (window.Auth) {
            window.Auth.clearUserSession();
        }
        currentUser = null;
        window.location.href = 'index.html';
    }
}

// Show loading state
function showLoadingState() {
    // Add loading class to buttons
    document.querySelectorAll('button[onclick="login()"], button[onclick="signup()"]').forEach(btn => {
        btn.classList.add('loading');
        btn.disabled = true;
    });
}

// Show success message
function showSuccessMessage(message) {
    // Create toast notification
    const toast = document.createElement('div');
    toast.className = 'toast success';
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => toast.classList.add('show'), 100);
    
    // Remove after delay
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Show section (for dashboard navigation)
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Update active menu item
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    
    const activeMenuItem = document.querySelector(`[onclick="showSection('${sectionId}')"]`).closest('.menu-item');
    if (activeMenuItem) {
        activeMenuItem.classList.add('active');
    }
    
    // Update current section
    currentSection = sectionId;
    
    // Trigger section-specific initialization
    if (typeof window[`init${sectionId.charAt(0).toUpperCase() + sectionId.slice(1)}Section`] === 'function') {
        window[`init${sectionId.charAt(0).toUpperCase() + sectionId.slice(1)}Section`]();
    }
}

// Scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Scroll to features section
function scrollToFeatures() {
    scrollToSection('features');
}

// Toggle mobile menu
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Utility function to format numbers
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// Utility function to format dates
function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(new Date(date));
}

// Utility function to generate random ID
function generateId() {
    return Math.random().toString(36).substr(2, 9);
}

// Utility function to debounce function calls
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

// Utility function to throttle function calls
function throttle(func, limit) {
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

// Add CSS for animations and transitions
const style = document.createElement('style');
style.textContent = `
    .animate {
        animation: slideUp 0.6s ease-out forwards;
    }
    
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .toast {
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--white);
        border-radius: var(--radius-lg);
        padding: var(--space-4);
        box-shadow: var(--shadow-xl);
        z-index: 3000;
        transform: translateX(400px);
        transition: transform var(--transition-normal);
    }
    
    .toast.show {
        transform: translateX(0);
    }
    
    .toast.success .toast-content {
        display: flex;
        align-items: center;
        gap: var(--space-2);
        color: var(--primary-green);
    }
    
    .loading {
        position: relative;
        color: transparent !important;
    }
    
    .loading::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 20px;
        height: 20px;
        margin: -10px 0 0 -10px;
        border: 2px solid var(--gray-300);
        border-top: 2px solid var(--primary-green);
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    @media (max-width: 768px) {
        .nav-menu {
            position: fixed;
            top: 70px;
            left: -100%;
            width: 100%;
            height: calc(100vh - 70px);
            background: var(--white);
            flex-direction: column;
            justify-content: flex-start;
            align-items: center;
            padding-top: var(--space-8);
            transition: left var(--transition-normal);
            box-shadow: var(--shadow-lg);
        }
        
        .nav-menu.active {
            left: 0;
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
    }
`;
document.head.appendChild(style);

// Export functions for use in other files
window.FoodLink = {
    showModal,
    closeModal,
    showSection,
    animateCounter,
    formatNumber,
    formatDate,
    generateId,
    debounce,
    throttle
};
