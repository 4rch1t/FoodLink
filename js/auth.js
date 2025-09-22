// Authentication JavaScript functionality

// Demo accounts data
const demoAccounts = {
    donor: {
        email: 'donor@foodlink.com',
        password: 'demo123',
        userType: 'donor',
        firstName: 'John',
        lastName: 'Smith',
        organizationName: 'Green Restaurant',
        phone: '+91 98765 43210'
    },
    ngo: {
        email: 'ngo@foodlink.com',
        password: 'demo123',
        userType: 'ngo',
        firstName: 'Sarah',
        lastName: 'Johnson',
        organizationName: 'Hope Community Center',
        phone: '+91 98765 43211'
    }
};

// Initialize authentication
document.addEventListener('DOMContentLoaded', function() {
    initializeAuth();
    setupEventListeners();
    setupPasswordStrength();
});

function initializeAuth() {
    // Check if user is already logged in
    const currentUser = getCurrentUser();
    if (currentUser) {
        redirectToDashboard(currentUser.userType);
        return;
    }
    
    // Set up form validation
    setupFormValidation();
}

function setupEventListeners() {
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

    // Form submission
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }

    // Password strength checking
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('input', checkPasswordStrength);
    }

    // Confirm password validation
    const confirmPasswordInput = document.getElementById('confirmPassword');
    if (confirmPasswordInput) {
        confirmPasswordInput.addEventListener('input', validatePasswordMatch);
    }

    // Social login buttons
    document.addEventListener('click', function(e) {
        if (e.target.closest('.google-btn')) {
            handleSocialLogin('google');
        } else if (e.target.closest('.facebook-btn')) {
            handleSocialLogin('facebook');
        }
    });
}

function setupFormValidation() {
    // Real-time email validation
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', validateEmail);
    }

    // Phone number formatting
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', formatPhoneNumber);
    }
}

function setupPasswordStrength() {
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('input', checkPasswordStrength);
    }
}

// Login handler
function handleLogin(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const userType = document.querySelector('.user-type-selector .user-type-btn.active').dataset.type;
    const email = formData.get('email');
    const password = formData.get('password');
    const rememberMe = formData.get('rememberMe');
    
    // Validate form
    if (!validateLoginForm(email, password)) {
        return;
    }
    
    // Show loading
    showLoadingOverlay();
    
    // Simulate API call
    setTimeout(() => {
        const user = authenticateUser(email, password, userType);
        
        if (user) {
            // Store user session
            storeUserSession(user, rememberMe);
            
            // Show success message
            showSuccessMessage('Login successful! Redirecting...');
            
            // Redirect to dashboard
            setTimeout(() => {
                redirectToDashboard(user.userType);
            }, 1500);
        } else {
            hideLoadingOverlay();
            showError('Invalid email or password. Please try again.');
        }
    }, 1500);
}

// Signup handler
function handleSignup(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const userType = document.querySelector('.user-type-selector .user-type-btn.active').dataset.type;
    
    // Validate form
    if (!validateSignupForm(formData)) {
        return;
    }
    
    // Show loading
    showLoadingOverlay();
    
    // Simulate API call
    setTimeout(() => {
        const user = createUser(formData, userType);
        
        // Store user session
        storeUserSession(user, false);
        
        // Show success message
        showSuccessMessage('Account created successfully! Redirecting...');
        
        // Redirect to dashboard
        setTimeout(() => {
            redirectToDashboard(user.userType);
        }, 2000);
    }, 2000);
}

// Authentication functions
function authenticateUser(email, password, userType) {
    // Check demo accounts first
    if (email === demoAccounts.donor.email && password === demoAccounts.donor.password && userType === 'donor') {
        return demoAccounts.donor;
    }
    
    if (email === demoAccounts.ngo.email && password === demoAccounts.ngo.password && userType === 'ngo') {
        return demoAccounts.ngo;
    }
    
    // Check stored users
    const storedUsers = getStoredUsers();
    const user = storedUsers.find(u => u.email === email && u.password === password && u.userType === userType);
    
    return user || null;
}

function createUser(formData, userType) {
    const user = {
        id: generateUserId(),
        email: formData.get('email'),
        password: formData.get('password'),
        userType: userType,
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        organizationName: formData.get('organizationName'),
        phone: formData.get('phone'),
        createdAt: new Date().toISOString(),
        newsletter: formData.get('newsletter') === 'on'
    };
    
    // Store user
    const storedUsers = getStoredUsers();
    storedUsers.push(user);
    localStorage.setItem('foodlink_users', JSON.stringify(storedUsers));
    
    return user;
}

// Form validation
function validateLoginForm(email, password) {
    if (!email || !password) {
        showError('Please fill in all required fields.');
        return false;
    }
    
    if (!isValidEmail(email)) {
        showError('Please enter a valid email address.');
        return false;
    }
    
    return true;
}

function validateSignupForm(formData) {
    const firstName = formData.get('firstName');
    const lastName = formData.get('lastName');
    const organizationName = formData.get('organizationName');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    const termsAgreement = formData.get('termsAgreement');
    
    // Check required fields
    if (!firstName || !lastName || !organizationName || !email || !phone || !password || !confirmPassword) {
        showError('Please fill in all required fields.');
        return false;
    }
    
    // Validate email
    if (!isValidEmail(email)) {
        showError('Please enter a valid email address.');
        return false;
    }
    
    // Validate phone
    if (!isValidPhone(phone)) {
        showError('Please enter a valid phone number.');
        return false;
    }
    
    // Validate password
    if (!isValidPassword(password)) {
        showError('Password must be at least 8 characters long and contain at least one letter and one number.');
        return false;
    }
    
    // Check password match
    if (password !== confirmPassword) {
        showError('Passwords do not match.');
        return false;
    }
    
    // Check terms agreement
    if (!termsAgreement) {
        showError('Please agree to the Terms of Service and Privacy Policy.');
        return false;
    }
    
    // Check if email already exists
    const storedUsers = getStoredUsers();
    if (storedUsers.some(u => u.email === email)) {
        showError('An account with this email already exists.');
        return false;
    }
    
    return true;
}

function validateEmail(e) {
    const email = e.target.value;
    const isValid = isValidEmail(email);
    
    if (email && !isValid) {
        e.target.style.borderColor = 'var(--primary-red)';
        showFieldError(e.target, 'Please enter a valid email address.');
    } else {
        e.target.style.borderColor = 'var(--gray-200)';
        hideFieldError(e.target);
    }
}

function validatePasswordMatch(e) {
    const confirmPassword = e.target.value;
    const password = document.getElementById('password').value;
    
    if (confirmPassword && password !== confirmPassword) {
        e.target.style.borderColor = 'var(--primary-red)';
        showFieldError(e.target, 'Passwords do not match.');
    } else {
        e.target.style.borderColor = 'var(--gray-200)';
        hideFieldError(e.target);
    }
}

function checkPasswordStrength(e) {
    const password = e.target.value;
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    
    if (!strengthBar || !strengthText) return;
    
    const strength = calculatePasswordStrength(password);
    
    // Remove previous strength classes
    strengthBar.classList.remove('weak', 'medium', 'strong');
    
    if (strength.score >= 80) {
        strengthBar.classList.add('strong');
        strengthText.textContent = 'Strong password';
        strengthText.style.color = 'var(--primary-green)';
    } else if (strength.score >= 60) {
        strengthBar.classList.add('medium');
        strengthText.textContent = 'Medium strength';
        strengthText.style.color = 'var(--primary-orange)';
    } else if (password.length > 0) {
        strengthBar.classList.add('weak');
        strengthText.textContent = 'Weak password';
        strengthText.style.color = 'var(--primary-red)';
    } else {
        strengthText.textContent = 'Password strength';
        strengthText.style.color = 'var(--gray-500)';
    }
}

// Utility functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

function isValidPassword(password) {
    const minLength = 8;
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    
    return password.length >= minLength && hasLetter && hasNumber;
}

function calculatePasswordStrength(password) {
    let score = 0;
    
    // Length score
    if (password.length >= 8) score += 20;
    if (password.length >= 12) score += 10;
    
    // Character variety
    if (/[a-z]/.test(password)) score += 10;
    if (/[A-Z]/.test(password)) score += 10;
    if (/\d/.test(password)) score += 10;
    if (/[^a-zA-Z\d]/.test(password)) score += 10;
    
    // Common patterns
    if (!/(.)\1{2,}/.test(password)) score += 10;
    if (!/123|abc|qwe/i.test(password)) score += 10;
    
    return { score: Math.min(score, 100) };
}

function formatPhoneNumber(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 0) {
        if (value.length <= 3) {
            value = value;
        } else if (value.length <= 6) {
            value = value.slice(0, 3) + ' ' + value.slice(3);
        } else if (value.length <= 10) {
            value = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6);
        } else {
            value = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6, 10);
        }
    }
    
    e.target.value = value;
}

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling;
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Session management
function storeUserSession(user, rememberMe) {
    const sessionData = {
        user: user,
        timestamp: Date.now(),
        rememberMe: rememberMe
    };
    
    if (rememberMe) {
        localStorage.setItem('foodlink_session', JSON.stringify(sessionData));
    } else {
        sessionStorage.setItem('foodlink_session', JSON.stringify(sessionData));
    }
}

function getCurrentUser() {
    // Check sessionStorage first
    let sessionData = sessionStorage.getItem('foodlink_session');
    
    // If not found, check localStorage
    if (!sessionData) {
        sessionData = localStorage.getItem('foodlink_session');
    }
    
    if (sessionData) {
        const session = JSON.parse(sessionData);
        
        // Check if session is still valid (24 hours for localStorage, until browser close for sessionStorage)
        const now = Date.now();
        const sessionAge = now - session.timestamp;
        const maxAge = session.rememberMe ? 24 * 60 * 60 * 1000 : Infinity; // 24 hours or until browser close
        
        if (sessionAge < maxAge) {
            return session.user;
        } else {
            // Session expired
            clearUserSession();
        }
    }
    
    return null;
}

function clearUserSession() {
    localStorage.removeItem('foodlink_session');
    sessionStorage.removeItem('foodlink_session');
}

function getStoredUsers() {
    const users = localStorage.getItem('foodlink_users');
    return users ? JSON.parse(users) : [];
}

function generateUserId() {
    return 'user_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
}

// Navigation
function redirectToDashboard(userType) {
    if (userType === 'donor') {
        window.location.href = 'donor.html';
    } else if (userType === 'ngo') {
        window.location.href = 'ngo.html';
    }
}

// Social login
function handleSocialLogin(provider) {
    showLoadingOverlay();
    
    // Simulate social login
    setTimeout(() => {
        hideLoadingOverlay();
        showError(`${provider.charAt(0).toUpperCase() + provider.slice(1)} login is not implemented in this demo.`);
    }, 1500);
}

// UI functions
function showLoadingOverlay() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.style.display = 'flex';
    }
}

function hideLoadingOverlay() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

function showError(message) {
    const errorToast = document.getElementById('errorToast');
    const errorMessage = document.getElementById('errorMessage');
    
    if (errorToast && errorMessage) {
        errorMessage.textContent = message;
        errorToast.style.display = 'block';
        
        setTimeout(() => {
            errorToast.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            errorToast.classList.remove('show');
            setTimeout(() => {
                errorToast.style.display = 'none';
            }, 300);
        }, 4000);
    }
}

function showSuccessMessage(message) {
    // Create success toast
    const toast = document.createElement('div');
    toast.className = 'toast success';
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 100);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function showFieldError(input, message) {
    hideFieldError(input);
    
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.cssText = `
        color: var(--primary-red);
        font-size: var(--font-size-xs);
        margin-top: var(--space-1);
    `;
    
    input.parentNode.parentNode.appendChild(errorElement);
}

function hideFieldError(input) {
    const existingError = input.parentNode.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

// Export functions for use in other files
window.Auth = {
    getCurrentUser,
    clearUserSession,
    redirectToDashboard
};
