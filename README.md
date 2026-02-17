# NGI Entrance - Engineering Exam Landing Page

A modern, fully responsive landing page for an Engineering Entrance Exam program. Built with React, React Bootstrap, and Font Awesome, designed to appeal to both college aspirants and their parents.

## 🎯 Features

### Core Features
- **100% Responsive Design** - Mobile, tablet, laptop, and desktop optimized
- **Modern UI/UX** - Premium, visually engaging design with smooth animations
- **Sticky Header** - Navigation header with contact information
- **Hero Section** - Full-width with parallax scrolling effect
- **Floating CTA Buttons** - Fixed WhatsApp and Call buttons with pulse animation
- **Content Sections** - Why Choose Us, Key Features, Who Should Join
- **Footer** - Minimal, clean footer with social links

### Interactive Elements
- Smooth scroll animations
- Reveal animations on scroll
- Hover effects on cards and buttons
- Parallax background movement
- Responsive image scaling
- Animated icons and transitions

## 🛠️ Tech Stack

- **React 19** - UI framework with functional components and hooks
- **React Bootstrap 2.10** - Grid system and responsive components
- **Bootstrap 5.3** - CSS framework for responsive design
- **Font Awesome 6.4** - Icon library
- **Vite** - Fast build tool and development server
- **CSS3** - Modern styling with animations and media queries

## 🎨 Color Scheme

```
Dark Blue:    #2d398b (Primary)
Light Blue:   #2caae1 (Secondary)
Orange:       #f08124 (Accent)
Black:        #221f1f (Text)
White:        #ffffff (Background)
Light Gray:   #f8f9fa (Section Background)
```

## 📁 Project Structure

```
src/
├── App.jsx          - Main component with all sections
├── App.css          - Complete styling with responsive design
├── main.jsx         - React entry point
├── index.css        - Global styles
└── assets/          - Static assets
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The development server will start at `http://localhost:5173`

## 📱 Responsive Breakpoints

The landing page is optimized for:
- **Mobile** (< 480px) - Compact layout with adjusted buttons and spacing
- **Tablet** (480px - 768px) - Medium layout with stacked sections
- **Laptop** (768px - 1200px) - Two-column layouts
- **Desktop** (> 1200px) - Full multi-column layouts

## 🎯 Key Sections

### Header
- Sticky navigation bar with gradient background
- Logo with animated bounce effect
- Contact information (WhatsApp, Phone, Email)
- Responsive design - stacks on mobile

### Hero Section
- Full-width gradient background with parallax effect
- Large headline and description
- Two CTA buttons (primary and secondary)
- Responsive image with hover zoom effect
- Slide-in animations on page load

### Why Choose Us
- 6 feature cards in 3-column grid
- Icons with color-coded accents
- Hover animations with card lift effect
- Reveal animations on scroll
- Responsive grid (1, 2, or 3 columns based on screen size)

### Key Features
- Two-column layout (feature list + image)
- Check-marked feature items
- Numbered circular badges
- Image with hover zoom effect
- Stacked on mobile devices

### Who Should Join
- Dual cards for students and parents
- Icon-based design
- Star-marked lists
- Color-coded borders (blue for students, dark blue for parents)
- Hover border color change to orange

### Final CTA Section
- Call-to-action with gradient background
- Large button with WhatsApp integration
- Responsive layout

### Footer
- Dark background with orange top border
- Three-column layout (Logo, Links, Contact)
- Centered mobile layout
- Social and email links

## 🔧 Customization

### Update Contact Information
Edit the phone numbers and email in `App.jsx`:
```jsx
// Update these with actual contact details
href="https://wa.me/919876543210"
href="tel:+919876543210"
href="mailto:info@ngi-entrance.com"
```

### Change Images
Replace the image URLs in the hero section and key features:
```jsx
src="https://images.unsplash.com/photo-..."
```

### Modify Colors
Update CSS variables in `App.css`:
```css
:root {
  --dark-blue: #2d398b;
  --light-blue: #2caae1;
  --orange: #f08124;
  /* ... other colors ... */
}
```

### Update Text Content
Modify headlines, descriptions, and feature lists directly in `App.jsx`

## 📊 Performance Optimization

- Lazy component loading
- Optimized images with responsive sizing
- CSS Grid and Flexbox for efficient layouts
- Minimal re-renders with React hooks
- Production build optimization with Vite

## ✅ Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## 📝 Key Code Features

### Parallax Effect
The hero section responds to scroll position for parallax background movement:
```jsx
style={{
  backgroundPosition: `center ${scrollY * 0.5}px`
}}
```

### Scroll-Based Reveal Animation
Sections become visible as user scrolls using Intersection Observer pattern:
```jsx
const handleScroll = () => {
  const sections = document.querySelectorAll('.reveal-section')
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.8) {
      section.classList.add('visible')
    }
  })
}
```

### Responsive Grid System
React Bootstrap's grid system automatically adjusts:
```jsx
<Col xs={12} sm={6} lg={4}>
  {/* 1 column on mobile, 2 on tablet, 3 on desktop */}
</Col>
```

## 🎬 Animations List

1. **Bounce** - Logo icon
2. **Pulse** - Floating CTA buttons on hover
3. **Slide In Left** - Hero text
4. **Slide In Right** - Hero image
5. **Fade In** - Global fade animations
6. **Slide Up** - Card reveal animations
7. **Scale & Rotate** - Feature icons on hover
8. **Translate & Lift** - Card hover effects

## 📱 Mobile Optimization

- Touch-friendly buttons (minimum 50x50px)
- Optimized font sizes for readability
- Reduced padding and margins on small screens
- Floating buttons repositioned for usability
- Flexible layouts that stack appropriately
- No horizontal scrolling on any device

## 🔐 Accessibility

- Semantic HTML structure
- Focus states for keyboard navigation
- Color contrast ratios meet WCAG standards
- Alt text for images (via Unsplash)
- Proper heading hierarchy
- ARIA labels where needed

## 📦 Dependencies

```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "react-bootstrap": "^2.10.0",
  "bootstrap": "^5.3.0",
  "@fortawesome/fontawesome-free": "^6.4.0"
}
```

## 🎓 Production Deployment

Build the project for production:
```bash
npm run build
```

This creates an optimized build in the `dist/` folder ready for deployment.

## 📄 License

This landing page is provided as-is for the NGI Entrance program.

## 🤝 Support

For customization or issues, please contact the development team.
