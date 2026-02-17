import { useState, useEffect } from 'react'
import { Container, Row, Col, Button, Table, Card, } from 'react-bootstrap'
import './App.css'
import heroImg from './assets/Images/heroImg.jpeg'


function App() {
  const [scrollY, setScrollY] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false);

  // Handle parallax and scroll animations
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)

      // Reveal sections on scroll
      const sections = document.querySelectorAll('.reveal-section')
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.8) {
          section.classList.add('visible')
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Load Meritto widget
  useEffect(() => {
    const scriptId = 'meritto-widget-script';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'text/javascript';
      script.async = true;
      script.src = 'https://widgets.in8.nopaperforms.com/emwgts.js';
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div className="app-container">
      {/* Header */}
      <header className="sticky-header">
        <Container fluid className="header-content">
          <Row className="align-items-center w-100">

            {/* Logo */}
            <Col xs={6} className="logo-section">
              <img src="./ngilFull.png" alt="Logo" />
            </Col>

            {/* Hamburger */}
            <Col xs={6} className="menu-icon-section">
              <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
              >
                <i className={`fas ${menuOpen ? "fa-times" : "fa-bars"}`}></i>
              </button>
            </Col>

            {/* Mobile Menu */}
            <Col
              xs={12}
              className={`contact-section mobile-menu ${menuOpen ? "open" : ""
                }`}
            >
              <div className="contact-items">
                <a
                  href="https://wa.me/918592884777"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item"
                >
                  <i className="fab fa-whatsapp text-success"></i>
                  <span className="contact-text text-dark">Chat on WhatsApp</span>
                </a>

                <a href="tel:+919656000005" className="contact-item">
                  <i className="fas fa-phone text-primary"></i>
                  <span className="contact-text text-dark">Call</span>
                </a>

                <a
                  href="mailto:admissionenquiry@nehrucolleges.com"
                  className="contact-item"
                >
                  <i className="fas fa-envelope text-danger"></i>
                  <span className="contact-text text-dark">Email</span>
                </a>
              </div>
            </Col>

          </Row>
        </Container>
      </header>

      {/* Floating CTA Buttons */}
      <div className="floating-cta">
        <a
          href="https://wa.me/918592884777"
          target="_blank"
          rel="noopener noreferrer"
          className="floating-btn whatsapp-btn"
          title="Chat on WhatsApp"
        >
          <i className="fab fa-whatsapp"></i>
        </a>
        <a
          href="tel:+919656000005"
          className="floating-btn call-btn"
          title="Call us"
        >
          <i className="fas fa-phone"></i>
        </a>
      </div>

      {/* Hero Section */}
      <section
        className="hero-section"
        style={{
          backgroundPosition: `center ${scrollY * 0.5}px`, backgroundImage: `linear-gradient(
          135deg,
          rgba(45, 57, 139, 0.85),
          rgba(44, 170, 225, 0.85)
        ), url(${heroImg})`
        }}
      >
        <div className="hero-overlay"></div>
        <Container>
          <div className="hero-content">
            {/* left side text and buttons */}
            <div className="hero-text">
              <h2 className="hero-title fw-bold  text-light">
                NGI-CET 2026: Your Gateway to Professional Excellence
              </h2>
              <p className="hero-description text-light">
                Join the legacy of the <strong> Nehru Group of Institutions (NGI).</strong> We cultivate the next generation of pioneers in <strong> Engineering, Architecture, Pharmacy, Nursing, and Law.</strong> Take the first step toward a world-class education and global career opportunities.
              </p>
             
            </div>

            {/* right side Meritto widget */}
            <div className="hero-widget">
              <Card className="hero-widget-card mx-auto">
                <Card.Body>
                  <h5 className="text-center mb-3 fw-bold text-success">Admission Open for 2026</h5>
                  <div
                    className="npf_wgts"
                    data-height="400px"
                    data-w="657c3686d5adc453e9a2d938225d5140"
                    style={{ width: '100%', minWidth: 0 }}
                  ></div>
                </Card.Body>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      {/* =====Important dates======== */}
      {/* <div className="sticky-dates-bar">
        <span>
          🗓️ <strong>Last Date to Apply:</strong> 20 Feb 2025
        </span>
        <span>
          📝 <strong>NGI-CET 2026 Exam:</strong> 28 Feb 2026
        </span>
        <span>
          📢 <strong>Results:</strong> To be announced
        </span>
      </div> */}


      {/* Why Choose Us Section */}
      <section id="why-choose" className="why-choose reveal-section">
        <Container>
          <div className="section-header">
            <h2>Why Choose NGI?</h2>

          </div>
          <Row className="g-4">
            <Col xs={12} sm={6} lg={3}>
              <div className="feature-card">
                <div className="feature-icon" style={{ color: '#f08124' }}>
                  <i className="fas fa-trophy"></i>
                </div>
                <h4>Top National Rankings</h4>
                <p>NAAC accredited autonomous institutions with NBA accredited courses
                </p>
              </div>
            </Col>

            <Col xs={12} sm={6} lg={3}>
              <div className="feature-card">
                <div className="feature-icon" style={{ color: '#2d398b' }}>
                  <i className="fas fa-briefcase"></i>
                </div>
                <h4>Exceptional Placements</h4>
                <p>100% placement assistance with a track record of global recruitment.</p>
              </div>
            </Col>

            <Col xs={12} sm={6} lg={3}>
              <div className="feature-card">
                <div className="feature-icon" style={{ color: '#2caae1' }}>
                  <i className="fas fa-handshake"></i>
                </div>
                <h4>Proven Success</h4>
                <p> ₹32 Lakhs Highest CTC | ₹7.8 Lakhs Average CTC.

                </p>
              </div>
            </Col>
            <Col xs={12} sm={6} lg={3}>
              <div className="feature-card">
                <div className="feature-icon" style={{ color: '#2d398b' }}>
                  <i className="fas fa-certificate"></i>
                </div>
                <h4>Industry-Aligned</h4>
                <p> Curriculums designed with industry leaders to ensure job readiness.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* =========1st Table section starts====== */}
      <div className='exam-pattern-container'>
        <Container >
          <section id='exam-pattern' className="exam-pattern-section ">
            <h2 className='mb-3 text-center '>Scholarship for Meritorious Students</h2><hr />
            <h4 className="mb-3 text-center text-success">NGI-CET 2026 Exam Pattern</h4>

            <p className="mb-4">
              The NGI-CET is a standardized, <span className='fw-bold'>Computer-Based Test (CBT)</span> designed to evaluate foundational knowledge and analytical skills.

            </p>

            <Table bordered responsive hover>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Total Duration</td>
                  <td>60 Minutes</td>
                </tr>
                <tr>
                  <td>Mode</td>
                  <td>Computer-Based Test (CBT) 100 Marks</td>
                </tr>
                <tr>
                  <td>Question Type</td>
                  <td>Multiple Choice Questions (MCQs)</td>
                </tr>
                <tr>
                  <td>Negative Marking</td>
                  <td>None</td>
                </tr>
                <tr>
                  <td>Total Marks</td>
                  <td>100 Marks</td>
                </tr>
              </tbody>
            </Table>
          </section>
          {/* <p><strong> Part 1: General Aptitude & Subject Knowledge (90 Mins)</strong></p>
        <ul>
          <li><span className='fw-bold'>Aptitude:</span> 25 Questions (50 Marks)
          </li>
          <li><span className='fw-bold'> Subject Knowledge:</span> 20 Questions (50 Marks)
          </li>
        </ul> */}
        </Container>


        {/* =======Table Section 2 ============ */}
        <Container>
          <section className="subject-sections">
            <h4 className="mb-3 text-center text-success">General Aptitude, Subject Knowledge & Psychometric Analysis (60 Mins)</h4>

            <Table bordered responsive hover>
              <thead>
                <tr>
                  <th>Stream</th>
                  <th>Subject-Based Sections</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Engineering & Architecture</td>
                  <td>Physics & Mathematics</td>
                </tr>
                <tr>
                  <td>Pharmacy & Health Science</td>
                  <td>Biology & Chemistry</td>
                </tr>
                <tr>
                  <td>Law</td>
                  <td>Current Affairs & General Knowledge</td>
                </tr>
              </tbody>
            </Table>
          </section>
          {/* <p><span className='fw-bold '>Part 2: Psychometric Analysis (30 Mins)</span></p>
        <ul>
          <li><span className='fw-bold'>Questions:</span>15 MCQs</li>
          <li><span className='fw-bold'>Marks:</span> 30 Marks</li>
        </ul> */}
        </Container>
      </div>

      {/* =======Eligibility criteria========== */}
      <section id='join'
        className="eligibility-section"
        style={{
          backgroundImage: `linear-gradient(
   rgba(45, 57, 139, 0.75),
    rgba(45, 57, 139, 0.75)

        ), url("https://i.pinimg.com/736x/89/a8/d6/89a8d6cf783732e1eca29d306ca6dbcb.jpg")`
        }}
      >
        <div className="eligibility-content">
          <h2 className='text-light'>Eligibility Criteria</h2>

          <ul>
            <li>
              <strong>Nationality:</strong> Indian National / NRI / OCI / PIO.
            </li>
            {/* <li>
              <strong>Age:</strong> Candidates born on or after July 1, 2005.

            </li> */}
            <li>
              <strong>Qualification:</strong>  Completed or appearing for <strong className='text-warning'>10+2 (Higher Secondary) </strong>.

            </li>
            <li>
              <strong>Minimum Marks:</strong> <strong className='text-warning'> 50% aggregate</strong> in +2/Equivalent
              .

            </li>
          </ul>
        </div>
      </section>

      {/* ========How to Apply========= */}
      <section className="how-to-apply">
        <Container>
          <h2 className="text-center mb-5">How to Apply</h2>

          <Row className='d-flex  justify-content-center'>
            <Col md={4} lg={2}>
              <Card className="step-card d-flex  justify-content-center align-items-center border-top border-warning border-4">
                <span className="step-number">1</span>
                <p className='fw-bold'>Registration</p>
                <Button
                  variant="success"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                >
                  Click here
                </Button>

              </Card>
            </Col>

            <Col md={4} lg={2}>
              <Card className="step-card d-flex  justify-content-center align-items-center  border-top border-warning border-4">
                <span className="step-number">2</span>
                <p className='fw-bold'> Fill Application</p>
                {/* <p>Enter personal and academic details accurately.</p> */}
              </Card>
            </Col>

            <Col md={4} lg={2}>
              <Card className="step-card d-flex  justify-content-center align-items-center border-top border-warning border-4">
                <span className="step-number">3</span>
                <p className='fw-bold'>Pay Registration Fee</p>
                {/* <p>Submit the <strong> ₹1000</strong> non-refundable application fee online.</p> */}
              </Card>
            </Col>

            <Col md={4} lg={2}>
              <Card className="step-card d-flex  justify-content-center align-items-center border-top border-warning border-4">
                <span className="step-number">4</span>
                <p className='fw-bold'>Upload Documents</p>
                {/* <p>Submit your passport photo and digital signature.
                </p> */}
              </Card>
            </Col>

            <Col md={4} lg={2}>
              <Card className="step-card d-flex  justify-content-center align-items-center border-top border-warning border-4">
                <span className="step-number">5</span>
                <p className='fw-bold'>Print Acknowledgement.</p>
                {/* <p>Save your application for future reference.</p> */}
              </Card>
            </Col>
          </Row>


        </Container>
      </section>

      {/* ==Accordion Section====== */}
      {/* <section className="faqs-section">
        <div className="container">
          <h2 className="mb-4 text-center">Quick FAQs</h2>

          <Accordion defaultActiveKey="0" flush>
            <Accordion.Item eventKey="0">
              <Accordion.Header>Is NGI-CET mandatory?</Accordion.Header>
              <Accordion.Body>
                No, candidates with valid <strong>JEE Main or KEAM or KLEE or NATA or KMAT or NEET or any similar central or state government approved entrance exam </strong> scores may also apply for merit-based admission.

              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="1">
              <Accordion.Header>Is there a Management Quota?</Accordion.Header>
              <Accordion.Body>
                Yes. Admissions under the management category are conducted based on merit. Candidates must have a valid score in NGI-CET or other government-approved entrance examinations, followed by the counseling process. online counselling (CSAP).

              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="2">
              <Accordion.Header>When do I choose my campus?</Accordion.Header>
              <Accordion.Body>
                Campus and branch selection occurs during the <strong>Online Counselling (CSAP)</strong>  after ranks are published.
              </Accordion.Body>
            </Accordion.Item>

           
          </Accordion>
        </div>

      </section> */}
      <Container>
        <p className='text-center text-danger '><span className='fw-bold'>Important Disclaimer:</span> NGI has not authorized any third-party agents for admissions. All processes are conducted strictly through our official website.
        </p>
      </Container>



      {/* CTA Section */}
      {/* <section className="cta-final reveal-section">
        <Container>
          <Row className="align-items-center">
            <Col xs={12} lg={8}>
              <h2>Ready to Transform Your Engineering Dreams into Reality?</h2>
              <p>Join the Nehru Group of Institutions and start your journey toward becoming an engineering leader. Apply now for NGJEE 2026!</p>
            </Col>
            <Col xs={12} lg={4} className="text-center">
              <button
                className="cta-btn primary-btn large-btn"
                onClick={() => window.open('https://wa.me/919876543210', '_blank')}
              >
                <i className="fab fa-whatsapp"></i> Get Free Consultation
              </button>
            </Col>
          </Row>
        </Container>
      </section> */}

      {/* Footer */}
      <footer className="footer">
        <Container>
          <Row className="footer-content">
            <Col xs={12} md={4} className="footer-section">
              <h5 className='text-warning'>Nehru Group Of Institutions</h5>
              <p className='text-light'>Your trusted partner in engineering exam preparation</p>
            </Col>
            <Col xs={12} md={4} className="footer-section">
              <h5 className='text-warning'>Quick Links</h5>
              <ul className="footer-links">
                <li><a href="#why-choose">Why Choose NGI</a></li>
                <li><a href="#exam-pattern">Exam Pattern</a></li>
                <li><a href="#join">Eligibility Criteria</a></li>
              </ul>
            </Col>
            <Col xs={12} md={4} className="footer-section">
              <h5 className='text-warning'>Contact Us</h5>
              <p>
                <a href="mailto:admissionenquiry@nehrucolleges.com">
                  <i className="fas fa-envelope"></i> admissionenquiry@nehrucolleges.com
                </a>
              </p>
              <p>
                <a href="tel:+919656000005">
                  <i className="fas fa-phone"></i> +91 9656000005
                </a>
              </p>
            </Col>
          </Row>
          <div className="footer-bottom ">
            <p className='text-warning'>&copy; 2026 NGI Entrance. All rights reserved.</p>
          </div>
        </Container>
      </footer>
    </div>
  )
}

export default App
