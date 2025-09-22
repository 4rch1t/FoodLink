// Donor dashboard specific JavaScript functionality

// Initialize donor dashboard
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('donor.html')) {
        // Check authentication
        const currentUser = window.Auth ? window.Auth.getCurrentUser() : null;
        if (!currentUser || currentUser.userType !== 'donor') {
            // Redirect to login if not authenticated as donor
            window.location.href = 'login.html';
            return;
        }
        initializeDonorDashboard();
    }
});

function initializeDonorDashboard() {
    setupUploadFunctionality();
    setupChartInitialization();
    setupHistoryFilters();
    setupImpactAnimations();
    setupNGOsMap();
    initializeCharts();
}

// Upload functionality
function setupUploadFunctionality() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');
    const uploadProgress = document.getElementById('uploadProgress');
    const aiResults = document.getElementById('aiResults');
    
    if (!uploadArea || !fileInput) return;
    
    // Click to upload
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });
    
    // File input change
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFileUpload(e.target.files[0]);
        }
    });
    
    // Drag and drop functionality
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileUpload(files[0]);
        }
    });
}

// Handle file upload
function handleFileUpload(file) {
    // Validate file type
    if (!file.type.startsWith('image/')) {
        showErrorMessage('Please upload an image file.');
        return;
    }
    
    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
        showErrorMessage('File size must be less than 10MB.');
        return;
    }
    
    // Show upload progress
    showUploadProgress();
    
    // Simulate upload and AI processing
    setTimeout(() => {
        showAIResults();
    }, 3000);
}

// Show upload progress
function showUploadProgress() {
    const uploadArea = document.getElementById('uploadArea');
    const uploadProgress = document.getElementById('uploadProgress');
    
    uploadArea.style.display = 'none';
    uploadProgress.style.display = 'block';
    
    // Animate progress bar
    const progressFill = uploadProgress.querySelector('.progress-fill');
    progressFill.style.width = '100%';
}

// Show AI results
function showAIResults() {
    const uploadProgress = document.getElementById('uploadProgress');
    const aiResults = document.getElementById('aiResults');
    
    uploadProgress.style.display = 'none';
    aiResults.style.display = 'block';
    
    // Animate in
    aiResults.style.opacity = '0';
    aiResults.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        aiResults.style.transition = 'all 0.5s ease-out';
        aiResults.style.opacity = '1';
        aiResults.style.transform = 'translateY(0)';
    }, 100);
}

// Quantity controls
function increaseQuantity() {
    const quantityInput = document.getElementById('quantity');
    const currentValue = parseInt(quantityInput.value);
    quantityInput.value = Math.min(currentValue + 1, 100);
}

function decreaseQuantity() {
    const quantityInput = document.getElementById('quantity');
    const currentValue = parseInt(quantityInput.value);
    quantityInput.value = Math.max(currentValue - 1, 1);
}

// Submit donation
function submitDonation() {
    const quantity = document.getElementById('quantity').value;
    const pickupTime = document.getElementById('pickupTime').value;
    
    // Validate form
    if (!quantity || quantity < 1) {
        showErrorMessage('Please enter a valid quantity.');
        return;
    }
    
    // Show loading state
    const submitBtn = document.querySelector('.donation-actions .btn-primary');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
    submitBtn.disabled = true;
    
    // Simulate submission
    setTimeout(() => {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Show success modal
        showModal('successModal');
        
        // Reset form
        resetUpload();
    }, 2000);
}

// Reset upload
function resetUpload() {
    const uploadArea = document.getElementById('uploadArea');
    const uploadProgress = document.getElementById('uploadProgress');
    const aiResults = document.getElementById('aiResults');
    const fileInput = document.getElementById('fileInput');
    
    uploadArea.style.display = 'block';
    uploadProgress.style.display = 'none';
    aiResults.style.display = 'none';
    
    // Reset file input
    fileInput.value = '';
    
    // Reset form fields
    document.getElementById('quantity').value = '15';
    document.getElementById('pickupTime').value = 'immediate';
    document.querySelector('.additional-info textarea').value = '';
}

// History filters
function setupHistoryFilters() {
    const filterButtons = document.querySelectorAll('.history-filters .filter-btn');
    const historyItems = document.querySelectorAll('.history-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter items
            const filter = button.dataset.filter;
            
            historyItems.forEach(item => {
                if (filter === 'all' || item.dataset.status === filter) {
                    item.style.display = 'flex';
                    item.style.animation = 'slideUp 0.3s ease-out';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Impact animations
function setupImpactAnimations() {
    const impactNumbers = document.querySelectorAll('.impact-number[data-target]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    animateCounter(entry.target);
                }, 200);
            }
        });
    }, {
        threshold: 0.5
    });
    
    impactNumbers.forEach(number => {
        observer.observe(number);
    });
}

// Initialize charts
function initializeCharts() {
    // Weekly chart
    const weeklyCtx = document.getElementById('weeklyChart');
    if (weeklyCtx) {
        new Chart(weeklyCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Meals Donated',
                    data: [12, 19, 15, 25, 22, 18, 31],
                    borderColor: '#4CAF50',
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#4CAF50',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 6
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
    
    // Category chart
    const categoryCtx = document.getElementById('categoryChart');
    if (categoryCtx) {
        new Chart(categoryCtx, {
            type: 'doughnut',
            data: {
                labels: ['Italian', 'Asian', 'Bakery', 'Salads', 'Desserts'],
                datasets: [{
                    data: [35, 25, 20, 15, 5],
                    backgroundColor: [
                        '#4CAF50',
                        '#FF9800',
                        '#2196F3',
                        '#9C27B0',
                        '#F44336'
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
    
    // Trend chart
    const trendCtx = document.getElementById('trendChart');
    if (trendCtx) {
        new Chart(trendCtx, {
            type: 'bar',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    label: 'Meals Donated',
                    data: [89, 112, 95, 134],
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
}

// Section initialization functions
function initUploadSection() {
    // Reset upload area when section is shown
    resetUpload();
}

function initImpactSection() {
    // Reinitialize charts if needed
    setTimeout(() => {
        initializeCharts();
    }, 100);
}

// NGOs Map functionality
function setupNGOsMap() {
    const mapElement = document.getElementById('ngoMap');
    if (!mapElement) return;
    
    // Chennai coordinates
    const chennaiCenter = [13.0827, 80.2707];
    
    // Initialize Leaflet map
    const map = L.map('ngoMap').setView(chennaiCenter, 11);
    
    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    // Chennai NGOs data
    const chennaiNGOs = [
        {
            name: 'Chennai Food Bank',
            lat: 13.0527,
            lng: 80.2507,
            type: 'food-bank',
            status: 'active',
            urgent: false,
            services: 'Food Distribution, Emergency Relief',
            contact: '+91 98765 43210',
            email: 'info@chennaifoodbank.org',
            address: 'Anna Nagar, Chennai',
            verified: true
        },
        {
            name: 'Hope Shelter',
            lat: 13.1027,
            lng: 80.2907,
            type: 'shelter',
            status: 'active',
            urgent: true,
            services: 'Homeless Shelter, Community Meals',
            contact: '+91 98765 43211',
            email: 'hope@shelter.org',
            address: 'T. Nagar, Chennai',
            verified: true
        },
        {
            name: 'Community Care Center',
            lat: 13.0727,
            lng: 80.2307,
            type: 'community',
            status: 'active',
            urgent: false,
            services: 'Community Support, Nutrition Programs',
            contact: '+91 98765 43212',
            email: 'care@community.org',
            address: 'Adyar, Chennai',
            verified: true
        },
        {
            name: 'Tamil Nadu Food Relief',
            lat: 13.1227,
            lng: 80.3107,
            type: 'food-bank',
            status: 'active',
            urgent: false,
            services: 'Food Distribution, Family Support',
            contact: '+91 98765 43213',
            email: 'relief@tnfood.org',
            address: 'Ambattur, Chennai',
            verified: true
        },
        {
            name: 'Children\'s Home',
            lat: 13.0827,
            lng: 80.3507,
            type: 'shelter',
            status: 'active',
            urgent: true,
            services: 'Children\'s Shelter, Educational Support',
            contact: '+91 98765 43214',
            email: 'children@home.org',
            address: 'Thiruvanmiyur, Chennai',
            verified: true
        },
        {
            name: 'Senior Care Foundation',
            lat: 13.0627,
            lng: 80.2007,
            type: 'community',
            status: 'active',
            urgent: false,
            services: 'Senior Care, Meal Programs',
            contact: '+91 98765 43215',
            email: 'senior@care.org',
            address: 'Mylapore, Chennai',
            verified: false
        }
    ];
    
    // Create custom icons
    const iconConfigs = {
        'food-bank': { color: '#4CAF50', icon: 'fas fa-utensils' },
        'shelter': { color: '#2196F3', icon: 'fas fa-home' },
        'community': { color: '#FF9800', icon: 'fas fa-users' }
    };
    
    // Add NGO markers
    chennaiNGOs.forEach(ngo => {
        const config = iconConfigs[ngo.type];
        const markerColor = ngo.urgent ? '#F44336' : config.color;
        
        const customIcon = L.divIcon({
            className: 'custom-marker',
            html: `
                <div class="marker-icon" style="background-color: ${markerColor}">
                    <i class="${config.icon}"></i>
                </div>
                ${ngo.urgent ? '<div class="marker-pulse" style="border-color: ' + markerColor + '"></div>' : ''}
            `,
            iconSize: [40, 40],
            iconAnchor: [20, 20]
        });
        
        const marker = L.marker([ngo.lat, ngo.lng], { icon: customIcon }).addTo(map);
        
        marker.bindPopup(`
            <div class="ngo-popup">
                <h4>${ngo.name}</h4>
                <p>${ngo.address}</p>
                <div class="popup-status ${ngo.urgent ? 'urgent' : 'active'}">
                    <i class="fas fa-${ngo.urgent ? 'exclamation-triangle' : 'check-circle'}"></i>
                    <span>${ngo.urgent ? 'Urgent Need' : 'Active'}</span>
                </div>
                <p><strong>Services:</strong> ${ngo.services}</p>
                <div class="popup-contact">
                    <div class="contact-info">
                        <i class="fas fa-phone"></i>
                        <span>${ngo.contact}</span>
                    </div>
                    <div class="contact-info">
                        <i class="fas fa-envelope"></i>
                        <span>${ngo.email}</span>
                    </div>
                </div>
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
            filterNGOsOnMap(filterType);
        });
    });
    
    // NGO list item clicks
    const ngoItems = document.querySelectorAll('.ngo-item');
    ngoItems.forEach(item => {
        item.addEventListener('click', () => {
            const ngoName = item.querySelector('.ngo-name').textContent;
            const ngo = chennaiNGOs.find(n => n.name === ngoName);
            if (ngo) {
                map.setView([ngo.lat, ngo.lng], 15);
                // Open popup for the specific NGO
                map.eachLayer(layer => {
                    if (layer instanceof L.Marker) {
                        const markerLat = layer.getLatLng().lat;
                        const markerLng = layer.getLatLng().lng;
                        if (Math.abs(markerLat - ngo.lat) < 0.001 && Math.abs(markerLng - ngo.lng) < 0.001) {
                            layer.openPopup();
                        }
                    }
                });
            }
        });
    });
    
    // Store map instance for later use
    mapElement._leaflet_map = map;
}

function filterNGOsOnMap(filterType) {
    const ngoItems = document.querySelectorAll('.ngo-item');
    
    ngoItems.forEach(item => {
        if (filterType === 'all' || item.dataset.type === filterType) {
            item.style.display = 'flex';
            item.style.animation = 'slideUp 0.3s ease-out';
        } else {
            item.style.display = 'none';
        }
    });
    
    // In a real app, this would also filter the map markers
    console.log('Filtering NGOs by type:', filterType);
}

function initNgosSection() {
    // Reinitialize map if needed
    setTimeout(() => {
        const mapElement = document.getElementById('ngoMap');
        if (mapElement && !mapElement._leaflet_map) {
            setupNGOsMap();
        }
    }, 100);
}

// Show error message
function showErrorMessage(message) {
    // Create error toast
    const toast = document.createElement('div');
    toast.className = 'toast error';
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas fa-exclamation-circle"></i>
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
    }, 4000);
}

// Add error toast styles
const errorToastStyle = document.createElement('style');
errorToastStyle.textContent = `
    .toast.error .toast-content {
        display: flex;
        align-items: center;
        gap: var(--space-2);
        color: var(--primary-red);
    }
    
    .toast.error .toast-content i {
        color: var(--primary-red);
    }
`;
document.head.appendChild(errorToastStyle);

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeDonorDashboard);
} else {
    initializeDonorDashboard();
}
