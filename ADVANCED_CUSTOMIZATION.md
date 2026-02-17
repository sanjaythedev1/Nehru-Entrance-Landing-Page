# Advanced Customization Guide

## Adding New Sections

### Adding a Testimonials Section

```jsx
{/* Testimonials Section - Add after Who Should Join */}
<section className="testimonials reveal-section">
  <Container>
    <div className="section-header">
      <h2>What Our Students Say</h2>
      <p>Success stories from our program alumni</p>
    </div>
    <Row className="g-4">
      <Col xs={12} md={6} lg={4}>
        <div className="testimonial-card">
          <div className="testimonial-rating">
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
          </div>
          <p className="testimonial-text">
            "This program transformed my understanding of engineering concepts. The mentors were incredibly supportive!"
          </p>
          <div className="testimonial-author">
            <h5>Rajesh Kumar</h5>
            <p>AIR 245 - NGI Entrance 2025</p>
          </div>
        </div>
      </Col>
      {/* Repeat for more testimonials */}
    </Row>
  </Container>
</section>
```

### Add to CSS:
```css
.testimonials {
  padding: 5rem 0;
  background: var(--white);
}

.testimonial-card {
  background: var(--light-gray);
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  text-align: center;
}

.testimonial-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 35px rgba(45, 57, 139, 0.15);
}

.testimonial-rating {
  color: #ffc107;
  font-size: 1.2rem;
  margin-bottom: 1rem;
}

.testimonial-text {
  font-style: italic;
  color: #666;
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.testimonial-author h5 {
  font-family: 'Poppins', sans-serif;
  color: var(--dark-blue);
  margin-bottom: 0.25rem;
}

.testimonial-author p {
  color: var(--orange);
  font-size: 0.9rem;
}
```

## Adding a FAQ Section

```jsx
import { useState } from 'react'

{/* FAQ Section */}
<section className="faq reveal-section">
  <Container>
    <div className="section-header">
      <h2>Frequently Asked Questions</h2>
      <p>Find answers to common questions about our program</p>
    </div>
    <Row>
      <Col lg={8} className="mx-auto">
        <div className="accordion">
          <FAQItem 
            question="What is the duration of the program?"
            answer="Our comprehensive program runs for 6 months with flexible start dates."
          />
          <FAQItem 
            question="Can I access classes offline?"
            answer="Yes! All recorded lectures can be downloaded for offline viewing."
          />
          <FAQItem 
            question="Is there a money-back guarantee?"
            answer="Absolutely. If you don't achieve your target score, we refund 100%."
          />
        </div>
      </Col>
    </Row>
  </Container>
</section>

{/* FAQ Item Component */}
function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="faq-item">
      <div 
        className="faq-question"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h5>{question}</h5>
        <i className={`fas fa-chevron-${isOpen ? 'up' : 'down'}`}></i>
      </div>
      {isOpen && <div className="faq-answer"><p>{answer}</p></div>}
    </div>
  )
}
```

### CSS for FAQ:
```css
.faq {
  padding: 5rem 0;
  background: var(--light-gray);
}

.faq-item {
  border: 1px solid var(--border-gray);
  border-radius: 8px;
  margin-bottom: 1rem;
  overflow: hidden;
  background: var(--white);
}

.faq-question {
  padding: 1.5rem;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.3s ease;
  background: var(--white);
}

.faq-question:hover {
  background: var(--light-gray);
  color: var(--orange);
}

.faq-question h5 {
  margin: 0;
  color: var(--dark-blue);
}

.faq-answer {
  padding: 0 1.5rem 1.5rem;
  border-top: 1px solid var(--border-gray);
  background: var(--light-gray);
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

## Adding a Newsletter Signup

```jsx
{/* Newsletter Section - Add before footer */}
<section className="newsletter">
  <Container>
    <Row className="align-items-center">
      <Col lg={6}>
        <h2>Stay Updated</h2>
        <p>Get latest tips, resources, and success stories delivered to your inbox</p>
      </Col>
      <Col lg={6}>
        <form className="newsletter-form" onSubmit={(e) => {
          e.preventDefault()
          alert('Thank you for subscribing!')
        }}>
          <input 
            type="email" 
            placeholder="Enter your email"
            required
          />
          <button type="submit" className="cta-btn primary-btn">
            Subscribe
          </button>
        </form>
      </Col>
    </Row>
  </Container>
</section>
```

### CSS:
```css
.newsletter {
  padding: 4rem 0;
  background: linear-gradient(135deg, var(--dark-blue) 0%, var(--light-blue) 100%);
  color: var(--white);
}

.newsletter h2 {
  font-family: 'Poppins', sans-serif;
  font-size: 2rem;
  margin-bottom: 1rem;
}

.newsletter p {
  font-size: 1.1rem;
  opacity: 0.9;
  margin-bottom: 2rem;
}

.newsletter-form {
  display: flex;
  gap: 1rem;
}

.newsletter-form input {
  flex: 1;
  padding: 1rem;
  border: none;
  border-radius: 8px;
  font-family: 'Roboto', sans-serif;
  font-size: 1rem;
}

@media (max-width: 768px) {
  .newsletter-form {
    flex-direction: column;
  }

  .newsletter h2 {
    font-size: 1.5rem;
  }
}
```

## Adding Google Analytics

```jsx
import { useEffect } from 'react'

function App() {
  useEffect(() => {
    // Add Google Analytics script
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX'
    document.head.appendChild(script)

    window.dataLayer = window.dataLayer || []
    function gtag(){dataLayer.push(arguments)}
    gtag('js', new Date())
    gtag('config', 'G-XXXXXXXXXX')
  }, [])

  return (
    // ... rest of component
  )
}
```

## Adding Form Validation

```jsx
import { useState } from 'react'

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    let newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = 'Valid email is required'
    }

    if (!formData.phone.match(/^\d{10}$/)) {
      newErrors.phone = 'Valid phone number required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      // Send form data to backend
      console.log('Form submitted:', formData)
      // Reset form
      setFormData({ name: '', email: '', phone: '', message: '' })
    }
  }

  return (
    // Form JSX here
  )
}
```

## Adding Dark Mode Toggle

```jsx
import { useState } from 'react'

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
  }, [isDarkMode])

  return (
    <>
      <button 
        className="dark-mode-toggle"
        onClick={() => setIsDarkMode(!isDarkMode)}
      >
        <i className={`fas fa-${isDarkMode ? 'sun' : 'moon'}`}></i>
      </button>
      {/* Rest of app */}
    </>
  )
}
```

### CSS Dark Mode:
```css
body.dark-mode {
  --black: #ffffff;
  --white: #1a1a1a;
  --light-gray: #2a2a2a;
}

.dark-mode-toggle {
  position: fixed;
  top: 20px;
  right: 80px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: var(--orange);
  color: var(--white);
  border: none;
  cursor: pointer;
  z-index: 1000;
  font-size: 1.2rem;
  transition: all 0.3s ease;
}

.dark-mode-toggle:hover {
  transform: scale(1.1);
}
```

## Performance Optimization Tips

### 1. Image Optimization
```jsx
// Use responsive images
<img 
  src="image-desktop.jpg"
  srcSet="image-mobile.jpg 480w, image-tablet.jpg 768w, image-desktop.jpg 1200w"
  sizes="(max-width: 480px) 100vw, (max-width: 768px) 100vw, 1200px"
  alt="Description"
/>
```

### 2. Code Splitting
```jsx
import { lazy, Suspense } from 'react'

const Testimonials = lazy(() => import('./sections/Testimonials'))

// In JSX
<Suspense fallback={<div>Loading...</div>}>
  <Testimonials />
</Suspense>
```

### 3. Optimize Animations
```css
/* Use transform and opacity for better performance */
.feature-card:hover {
  transform: translateY(-10px);  /* Good */
  /* Avoid: top: -10px; */
}
```

## SEO Optimization

```jsx
import { useEffect } from 'react'

function App() {
  useEffect(() => {
    // Update meta tags
    document.title = "NGI Entrance - Engineering Exam Preparation"
    document.querySelector('meta[name="description"]').content = 
      "Master the NGI Entrance Exam with expert guidance and proven strategies"
    
    // Add schema markup
    const schema = {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "name": "NGI Entrance",
      "description": "Engineering entrance exam preparation"
    }
    
    const scriptTag = document.createElement('script')
    scriptTag.type = 'application/ld+json'
    scriptTag.innerHTML = JSON.stringify(schema)
    document.head.appendChild(scriptTag)
  }, [])

  return (
    // App JSX
  )
}
```

---

These are production-ready code snippets you can integrate into the landing page. Each section includes HTML, JSX, and CSS code ready to use!
