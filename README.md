# FoodLink - Food Redistribution Platform

A stunning React.js prototype for FoodLink, a food redistribution platform that connects restaurants, supermarkets, and NGOs to reduce food waste and fight hunger. Built with vanilla HTML, CSS, and JavaScript for exceptional UI/UX design.

## 🌟 Features

### Landing Page
- **Hero Section** with animated particles and compelling value proposition
- **Feature Highlights** showcasing AI food recognition, location-based matching, and impact tracking
- **Impact Metrics** with animated counters and statistics
- **Responsive Design** optimized for all devices
- **Smooth Animations** and micro-interactions throughout

### Donor Dashboard
- **Photo Upload Interface** with drag-and-drop functionality
- **AI Food Recognition** simulation with realistic results
- **Impact Metrics Dashboard** with animated counters and charts
- **Donation History** with filtering and status tracking
- **Achievement System** to gamify the donation experience

### NGO Dashboard
- **Real-time Notifications** for available food donations
- **Interactive Map** using Leaflet showing nearby donors
- **Profile Setup Form** with comprehensive organization details
- **Impact Tracking** showing meals received and community impact
- **Pickup History** with detailed tracking

## 🎨 Design Features

- **Modern Color Palette**: Greens for sustainability, warm oranges for food
- **Beautiful Typography**: Inter font family for clean, readable text
- **Subtle Shadows & Gradients**: Professional depth and visual hierarchy
- **Smooth Hover Effects**: Engaging micro-animations
- **Responsive Grid Layouts**: Adaptive design for all screen sizes
- **Professional Iconography**: Font Awesome icons throughout

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### Installation

1. **Clone or download the project files**
   ```bash
   git clone [repository-url]
   cd foodlink-prototype
   ```

2. **Open in your browser**
   - Simply open `index.html` in your web browser
   - Or use a local server for development:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx serve .
     
     # Using PHP
     php -S localhost:8000
     ```

3. **Navigate the platform**
   - Start at the landing page (`index.html`)
   - Use the login/signup modals to access dashboards
   - Choose between Donor and NGO user types

## 📁 Project Structure

```
foodlink-prototype/
├── index.html              # Landing page
├── donor.html              # Donor dashboard
├── ngo.html                # NGO dashboard
├── styles/
│   ├── main.css           # Base styles and components
│   ├── landing.css        # Landing page specific styles
│   ├── donor.css          # Donor dashboard styles
│   └── ngo.css            # NGO dashboard styles
├── js/
│   ├── main.js            # Core functionality
│   ├── landing.js         # Landing page animations
│   ├── donor.js           # Donor dashboard functionality
│   └── ngo.js             # NGO dashboard functionality
└── README.md              # This file
```

## 🎯 User Flows

### For Donors (Restaurants/Supermarkets)
1. **Login/Signup** → Access donor dashboard
2. **Upload Food Photo** → AI analyzes and identifies food
3. **Review AI Results** → Adjust quantity and pickup time
4. **Submit Donation** → Track impact and history
5. **View Metrics** → See contribution to fighting hunger

### For NGOs
1. **Login/Signup** → Access NGO dashboard
2. **Browse Notifications** → See available food donations
3. **Use Map View** → Find nearby donors and plan routes
4. **Claim Donations** → Schedule pickups
5. **Track Impact** → Monitor meals distributed

## 🛠️ Technical Implementation

### Frontend Technologies
- **HTML5**: Semantic markup and accessibility
- **CSS3**: Modern styling with CSS Grid, Flexbox, and animations
- **Vanilla JavaScript**: No frameworks, pure ES6+ JavaScript
- **Chart.js**: For data visualization and impact metrics
- **Leaflet**: For interactive maps in NGO dashboard
- **Font Awesome**: Professional iconography

### Key Features Implemented
- **Responsive Design**: Mobile-first approach with breakpoints
- **Accessibility**: ARIA labels, keyboard navigation, focus management
- **Performance**: Optimized animations, lazy loading, efficient DOM manipulation
- **Cross-browser Compatibility**: Works on all modern browsers
- **Progressive Enhancement**: Core functionality works without JavaScript

### Mock Data & Simulations
- **AI Food Recognition**: Simulated with realistic food identification
- **Real-time Updates**: Mock notifications and status changes
- **Interactive Maps**: Sample donor locations and routing
- **Charts & Metrics**: Animated counters and data visualization
- **User Authentication**: Local storage simulation

## 🎨 Design System

### Color Palette
```css
--primary-green: #4CAF50    /* Sustainability, success */
--secondary-green: #66BB6A  /* Lighter green variants */
--primary-orange: #FF9800   /* Food, warmth */
--secondary-orange: #FFB74D /* Lighter orange variants */
--primary-blue: #2196F3     /* Trust, technology */
--gray-scale: #FAFAFA to #212121 /* Neutral tones */
```

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Scale**: Responsive typography with rem units

### Spacing System
- **Base Unit**: 0.25rem (4px)
- **Scale**: 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20
- **Consistent**: Used throughout all components

## 📱 Responsive Breakpoints

```css
/* Mobile First Approach */
@media (max-width: 480px)  /* Small mobile */
@media (max-width: 768px)  /* Mobile */
@media (max-width: 1024px) /* Tablet */
/* Desktop: 1024px+ */
```

## 🚀 Performance Optimizations

- **CSS Animations**: Hardware-accelerated transforms
- **Intersection Observer**: Efficient scroll-based animations
- **Debounced Functions**: Optimized event handling
- **Lazy Loading**: Images and components loaded on demand
- **Minimal Dependencies**: Fast loading with vanilla JavaScript

## 🔧 Customization

### Adding New Features
1. **HTML**: Add new sections or components
2. **CSS**: Extend existing styles or create new ones
3. **JavaScript**: Add functionality to appropriate files

### Styling Modifications
- **Colors**: Update CSS custom properties in `:root`
- **Typography**: Modify font imports and scale
- **Spacing**: Adjust spacing scale variables
- **Components**: Extend existing component styles

### Adding New Pages
1. Create new HTML file
2. Link appropriate CSS files
3. Include JavaScript functionality
4. Update navigation and routing

## 🌐 Browser Support

- **Chrome**: 60+
- **Firefox**: 55+
- **Safari**: 12+
- **Edge**: 79+
- **Mobile**: iOS Safari 12+, Chrome Mobile 60+

## 📄 License

This project is a prototype demonstration and is provided for educational and portfolio purposes.

## 🤝 Contributing

This is a prototype project. For production use, consider:
- Adding backend integration
- Implementing real authentication
- Adding data persistence
- Enhancing accessibility features
- Adding unit tests

## 📞 Contact

For questions about this prototype or to discuss the FoodLink concept, please reach out through the project repository.

---

**Built with ❤️ for a sustainable future where no food goes to waste.**
