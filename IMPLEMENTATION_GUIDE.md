# NGI Entrance Landing Page - Implementation Guide

## Quick Start Guide

### What You Have
A complete, production-ready landing page for an Engineering Entrance Exam with:
- ✅ Responsive design for all devices
- ✅ Modern UI with smooth animations
- ✅ React + React Bootstrap + Font Awesome
- ✅ Floating CTA buttons
- ✅ Parallax scrolling effect
- ✅ Clean, commented code

### Running the Project

```bash
# Install dependencies (one-time only)
npm install

# Start development server
npm run dev

# Access at http://localhost:5173
```

## Essential Customizations

### 1. Update Contact Information
**File:** `src/App.jsx`

Find and replace all instances of:
```jsx
// OLD
href="https://wa.me/919876543210"
href="tel:+919876543210"
href="mailto:info@ngi-entrance.com"

// NEW - with your actual contact details
href="https://wa.me/YOURCOUNTRYCODE+PHONENUMBER"
href="tel:+YOURCOUNTRYCODE+PHONENUMBER"
href="mailto:youremail@yoursite.com"
```

**Lines to update:**
- Line 51: WhatsApp link in header
- Line 55: Phone link in header  
- Line 59: Email link in header
- Line 71: WhatsApp floating button
- Line 81: Phone floating button
- Line 130: WhatsApp CTA button
- Line 368: Footer WhatsApp mention
- Line 372: Footer email
- Line 375: Footer phone

### 2. Update Images
**File:** `src/App.jsx`

Replace placeholder URLs with your own images:
```jsx
// Hero image (Line 135)
src="https://images.unsplash.com/photo-523580494863-6f3031224c94?w=600&q=80"

// Key Features image (Line 268)
src="https://images.unsplash.com/photo-552664730-d307ca884978?w=600&q=80"
```

### 3. Update Text Content
**File:** `src/App.jsx`

Key sections to customize:
- **Hero Title** (Line 117) - Main headline
- **Hero Description** (Line 122) - Subtitle
- **Feature Card Titles & Descriptions** (Lines 165-195) - Why Choose Us section
- **Feature List Items** (Lines 234-264) - Key Features
- **Student/Parent Card Content** (Lines 295-327) - Who Should Join
- **Final CTA Title & Description** (Lines 331-333) - Call-to-action
- **Footer Content** (Lines 345-377) - Company info

### 4. Customize Colors
**File:** `src/App.css`

Update CSS variables (Lines 19-26):
```css
:root {
  --dark-blue: #2d398b;      /* Primary color */
  --light-blue: #2caae1;     /* Secondary color */
  --orange: #f08124;         /* Accent color */
  --black: #221f1f;          /* Text color */
  --white: #ffffff;
  --light-gray: #f8f9fa;
  --border-gray: #e0e0e0;
}
```

### 5. Change Company/Brand Name
Replace "NGI Entrance" throughout:
- **Header Logo** (Line 44) - `<h1 className="header-logo">`
- **Footer Section** (Line 345) - Footer title
- **Footer Copyright** (Line 376) - Copyright text

## Key Features Breakdown

### Header Features
✅ Sticky positioning
✅ Gradient background
✅ Animated logo
✅ Responsive contact icons
✅ Smooth hover effects

### Hero Section
✅ Parallax scrolling
✅ Gradient overlay
✅ Dual CTA buttons
✅ Responsive image
✅ Slide-in animations

### Floating Buttons
✅ Fixed position on right side
✅ WhatsApp (green) and Call (orange) options
✅ Pulse animation on hover
✅ Responsive sizing on mobile
✅ Repositioned on small screens

### Content Cards
✅ Feature cards with hover lift effect
✅ Color-coded icons
✅ Smooth transitions
✅ Responsive grid layout
✅ Reveal animations on scroll

### Responsive Design
✅ Mobile: < 480px (single column, compact)
✅ Tablet: 480px - 768px (two columns, adjusted spacing)
✅ Laptop: 768px - 1200px (mixed layout)
✅ Desktop: > 1200px (full multi-column)

## Building for Production

```bash
# Create optimized production build
npm run build

# Preview the production build
npm run preview

# The optimized files will be in the 'dist/' folder
```

## File Structure
```
src/
├── App.jsx              ← Main component (all content)
├── App.css              ← All styles (2100+ lines)
├── main.jsx             ← React entry point
├── index.css            ← Global styles
└── assets/              ← Static files
```

## Important Notes

1. **Font Awesome Icons** - Already included via CDN in App.css
2. **Bootstrap CSS** - Already imported in main.jsx
3. **Smooth Scrolling** - Built-in via CSS `scroll-behavior: smooth`
4. **Animations** - All CSS-based, no external libraries needed
5. **Performance** - Optimized for fast loading on all devices

## Deployment Options

### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Option 2: Netlify
- Connect GitHub repo
- Build command: `npm run build`
- Publish directory: `dist`

### Option 3: Traditional Hosting
1. Run `npm run build`
2. Upload the `dist/` folder contents to your server

## Common Customizations

### Change Section IDs
If you add new sections, update their IDs:
```jsx
// In JSX - add ID to section
<section id="new-section">

// In footer - add link
<li><a href="#new-section">Section Name</a></li>

// In JavaScript
scrollToSection('new-section')
```

### Add New Feature Cards
Copy this template and modify:
```jsx
<Col xs={12} sm={6} lg={4}>
  <div className="feature-card">
    <div className="feature-icon" style={{ color: '#f08124' }}>
      <i className="fas fa-icon-name"></i>
    </div>
    <h4>Feature Title</h4>
    <p>Feature description goes here</p>
  </div>
</Col>
```

### Customize Animations
Edit keyframes in `App.css`:
- `bounce` (Line 75) - Logo animation
- `pulse` (Line 166) - CTA button animation
- `slideInLeft` (Line 334) - Hero text animation
- `slideInRight` (Line 345) - Hero image animation

## Testing Checklist

- [ ] Test on mobile (< 480px)
- [ ] Test on tablet (768px)
- [ ] Test on desktop (1200px+)
- [ ] Check all links work (WhatsApp, phone, email)
- [ ] Verify images load correctly
- [ ] Test hover effects
- [ ] Test scroll animations
- [ ] Check footer links
- [ ] Test floating buttons on mobile

## Support & Help

**Common Issues:**

1. **Images not loading** - Replace with valid image URLs
2. **WhatsApp link not working** - Check country code format
3. **Animations not smooth** - Check browser hardware acceleration
4. **Floating buttons overlapping** - Adjust z-index in App.css
5. **Mobile layout broken** - Clear browser cache and refresh

## Next Steps

1. Customize all contact information
2. Replace placeholder images
3. Update all text content
4. Test on real devices
5. Deploy to your server/hosting
6. Monitor performance
7. Gather user feedback

---

**Created:** January 2026
**Last Updated:** January 2026
**Status:** Production Ready ✅
