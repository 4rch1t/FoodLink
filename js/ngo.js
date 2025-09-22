// NGO dashboard specific JavaScript functionality

// Initialize NGO dashboard
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('ngo.html')) {
        // Check authentication
        const currentUser = window.Auth ? window.Auth.getCurrentUser() : null;
        if (!currentUser || currentUser.userType !== 'ngo') {
            // Redirect to login if not authenticated as NGO
            window.location.href = 'login.html';
            return;
        }
        initializeNGODashboard();
    }
});

function initializeNGODashboard() {
    setupNotificationFilters();
    setupMapInitialization();
    setupProfileForm();
    setupImpactCharts();
    setupHistoryFilters();
    setupClaimFunctionality();
}

// Notification filters
function setupNotificationFilters() {
    const filterButtons = document.querySelectorAll('.notifications-filters .filter-btn');
    const notificationCards = document.querySelectorAll('.notification-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter notifications
            const filter = button.dataset.filter;
            
            notificationCards.forEach(card => {
                if (filter === 'all' || card.dataset.filter === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'slideUp 0.3s ease-out';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Map initialization
function setupMapInitialization() {
    const mapElement = document.getElementById('donorMap');
    if (!mapElement) return;
    
    // Initialize Leaflet map
    const map = L.map('donorMap').setView([37.7749, -122.4194], 12); // San Francisco coordinates
    
    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    // Add mock donor markers
    const donors = [
        {
            name: 'Green Restaurant',
            lat: 37.7849,
            lng: -122.4094,
            type: 'restaurant',
            priority: 'urgent',
            food: 'Pizza Slices • 15 servings'
        },
        {
            name: 'Fresh Market Co.',
            lat: 37.7649,
            lng: -122.4294,
            type: 'market',
            priority: 'normal',
            food: 'Mixed Salads • 8 servings'
        },
        {
            name: 'Downtown Bakery',
            lat: 37.7549,
            lng: -122.4394,
            type: 'bakery',
            priority: 'bulk',
            food: 'Artisan Bread • 25 servings'
        },
        {
            name: 'Corner Café',
            lat: 37.7749,
            lng: -122.4494,
            type: 'restaurant',
            priority: 'normal',
            food: 'Sandwiches • 12 servings'
        },
        {
            name: 'Organic Grocery',
            lat: 37.7949,
            lng: -122.3994,
            type: 'market',
            priority: 'bulk',
            food: 'Fresh Produce • 30 servings'
        }
    ];
    
    // Create custom icons
    const iconConfigs = {
        urgent: { color: '#F44336', icon: 'fas fa-exclamation-triangle' },
        normal: { color: '#4CAF50', icon: 'fas fa-clock' },
        bulk: { color: '#2196F3', icon: 'fas fa-boxes' }
    };
    
    donors.forEach(donor => {
        const config = iconConfigs[donor.priority];
        
        const customIcon = L.divIcon({
            className: 'custom-marker',
            html: `
                <div class="marker-icon" style="background-color: ${config.color}">
                    <i class="${config.icon}"></i>
                </div>
                <div class="marker-pulse" style="border-color: ${config.color}"></div>
            `,
            iconSize: [40, 40],
            iconAnchor: [20, 20]
        });
        
        const marker = L.marker([donor.lat, donor.lng], { icon: customIcon }).addTo(map);
        
        marker.bindPopup(`
            <div class="popup-content">
                <h4>${donor.name}</h4>
                <p class="popup-food">${donor.food}</p>
                <div class="popup-priority ${donor.priority}">
                    <i class="${config.icon}"></i>
                    <span>${donor.priority}</span>
                </div>
                <button class="btn-primary btn-small" onclick="claimFromMap('${donor.name}')">
                    Claim Donation
                </button>
            </div>
        `);
    });
    
    // Map filter functionality
    const mapFilterButtons = document.querySelectorAll('.map-filter-btn');
    mapFilterButtons.forEach(button => {
        button.addEventListener('click', () => {
            mapFilterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filterType = button.dataset.type;
            // In a real app, this would filter markers based on type
            console.log('Filtering by type:', filterType);
        });
    });
}

// Profile form setup
function setupProfileForm() {
    const profileForm = document.querySelector('.profile-form');
    if (!profileForm) return;
    
    profileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show loading state
        const submitBtn = profileForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Saving...';
        submitBtn.disabled = true;
        
        // Simulate save
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            showSuccessMessage('Profile updated successfully!');
        }, 1500);
    });
}

// Impact charts
function setupImpactCharts() {
    // Distribution chart
    const distributionCtx = document.getElementById('distributionChart');
    if (distributionCtx) {
        new Chart(distributionCtx, {
            type: 'bar',
            data: {
                labels: ['Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Meals Distributed',
                    data: [987, 1156, 1247],
                    backgroundColor: 'rgba(76, 175, 80, 0.8)',
                    borderColor: '#4CAF50',
                    borderWidth: 1,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }
    
    // Food categories chart
    const foodCategoriesCtx = document.getElementById('foodCategoriesChart');
    if (foodCategoriesCtx) {
        new Chart(foodCategoriesCtx, {
            type: 'pie',
            data: {
                labels: ['Italian', 'Asian', 'Bakery', 'Salads', 'Desserts', 'Other'],
                datasets: [{
                    data: [30, 25, 20, 15, 5, 5],
                    backgroundColor: [
                        '#4CAF50',
                        '#FF9800',
                        '#2196F3',
                        '#9C27B0',
                        '#F44336',
                        '#795548'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                }
            }
        });
    }
}

// History filters
function setupHistoryFilters() {
    const filterButtons = document.querySelectorAll('#history .history-filters .filter-btn');
    const historyItems = document.querySelectorAll('#history .history-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter items
            const filter = button.dataset.filter;
            
            historyItems.forEach(item => {
                if (filter === 'all' || item.dataset.filter === filter) {
                    item.style.display = 'flex';
                    item.style.animation = 'slideUp 0.3s ease-out';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Claim functionality
function setupClaimFunctionality() {
    // Claim donation buttons
    document.addEventListener('click', (e) => {
        if (e.target.closest('.notification-actions .btn-primary')) {
            e.preventDefault();
            const card = e.target.closest('.notification-card');
            const foodName = card.querySelector('h3').textContent;
            claimDonation(foodName);
        }
    });
}

function claimDonation(foodName) {
    // Show claim modal
    const modal = document.getElementById('claimModal');
    if (modal) {
        // Update modal content based on food name
        const modalImage = modal.querySelector('.claim-image img');
        const modalTitle = modal.querySelector('.claim-info h3');
        
        if (foodName.includes('Pizza')) {
            modalImage.src = 'https://via.placeholder.com/120x120/FF9800/ffffff?text=🍕';
        } else if (foodName.includes('Salad')) {
            modalImage.src = 'https://via.placeholder.com/120x120/4CAF50/ffffff?text=🥗';
        } else if (foodName.includes('Bread')) {
            modalImage.src = 'https://via.placeholder.com/120x120/2196F3/ffffff?text=🍞';
        }
        
        modalTitle.textContent = foodName;
        
        showModal('claimModal');
    }
}

function claimFromMap(donorName) {
    // Close any open popups
    const map = document.querySelector('#donorMap');
    if (map && map._leaflet_map) {
        map._leaflet_map.closePopup();
    }
    
    // Show claim modal
    claimDonation(`${donorName} Donation`);
}

function viewDetails(foodType) {
    // In a real app, this would show detailed information
    console.log('Viewing details for:', foodType);
}

// Section initialization functions
function initNotificationsSection() {
    // Update notification badge count
    const notifications = document.querySelectorAll('.notification-card');
    const badge = document.querySelector('.notification-badge');
    if (badge) {
        badge.textContent = notifications.length;
    }
}

function initMapSection() {
    // Reinitialize map if needed
    setTimeout(() => {
        const mapElement = document.getElementById('donorMap');
        if (mapElement && !mapElement._leaflet_map) {
            setupMapInitialization();
        }
    }, 100);
}

function initProfileSection() {
    // Focus first input
    const firstInput = document.querySelector('.profile-form input');
    if (firstInput) {
        firstInput.focus();
    }
}

function initImpactSection() {
    // Animate impact numbers
    const impactNumbers = document.querySelectorAll('.impact-stat .stat-number[data-target]');
    impactNumbers.forEach((number, index) => {
        setTimeout(() => {
            animateCounter(number);
        }, index * 200);
    });
    
    // Reinitialize charts
    setTimeout(() => {
        setupImpactCharts();
    }, 100);
}

function initHistorySection() {
    // Update history items
    console.log('History section initialized');
}

// Add map marker styles
const mapStyle = document.createElement('style');
mapStyle.textContent = `
    .custom-marker {
        background: transparent;
        border: none;
    }
    
    .marker-icon {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 16px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        position: relative;
        z-index: 2;
    }
    
    .marker-pulse {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 40px;
        height: 40px;
        border-radius: 50%;
        border: 2px solid;
        animation: pulse 2s infinite;
        z-index: 1;
    }
    
    @keyframes pulse {
        0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(2);
            opacity: 0;
        }
    }
    
    .popup-content {
        min-width: 200px;
    }
    
    .popup-content h4 {
        margin: 0 0 8px 0;
        color: var(--gray-900);
    }
    
    .popup-food {
        margin: 0 0 8px 0;
        color: var(--gray-600);
        font-size: 14px;
    }
    
    .popup-priority {
        display: flex;
        align-items: center;
        gap: 4px;
        margin: 8px 0;
        padding: 4px 8px;
        border-radius: 12px;
        font-size: 12px;
        font-weight: 500;
        text-transform: uppercase;
    }
    
    .popup-priority.urgent {
        background: var(--light-red);
        color: var(--primary-red);
    }
    
    .popup-priority.normal {
        background: var(--light-green);
        color: var(--primary-green);
    }
    
    .popup-priority.bulk {
        background: var(--light-blue);
        color: var(--primary-blue);
    }
`;
document.head.appendChild(mapStyle);

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeNGODashboard);
} else {
    initializeNGODashboard();
}
