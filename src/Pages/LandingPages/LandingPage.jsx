import { useState, useEffect } from 'react'
import { Container, Row, Col, Button, Table, Card, } from 'react-bootstrap'
import './LandingPage.css'
import heroImg from '../../assets/Images/heroImg.jpeg'
import Header from '../../Components/Header/Header'
import Footer from '../../Components/Footer/Footer'
import z from '../../assets/Images/z.png'
import im3 from '../../assets/Images/im3.webp'



function LandingPage() {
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
            <Header />

            {/* Floating CTA Buttons */}
            {/* <div className="floating-cta">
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
            </div> */}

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

            {/* -------------- Scholarship for Meritorious Students---------------- */}
            <section className="scholarship-hero">
                <Container>
                    <div className="scholarship-hero-content">

                        {/* LEFT SIDE - TEXT */}
                        <div className="scholarship-text">
                            <h2>Scholarship for Meritorious Students</h2>
                            <p>
                                Unlock exclusive academic benefits through NGI-CET 2026.
                                Showcase your knowledge and earn scholarships based on
                                performance and merit.
                            </p>
                        </div>

                        {/* RIGHT SIDE - IMAGE */}
                        <div className="scholarship-image-wrapper">
                            <img
                                src={z}
                                alt="Scholarship"
                            />
                        </div>

                    </div>
                </Container>
            </section>

            {/* =========1st Table section starts====== */}
            <div className='exam-pattern-container'>

                <Container>
                    <section id='exam-pattern' className="exam-pattern-section">
                        <h2 className='mb-3 text-center text-warning'>
                            NGI-CET 2026 Exam Pattern
                        </h2>
                        <hr />


                        <p className="mb-4 text-light">
                            The NGI-CET is a standardized,
                            <span className='fw-bold'> Computer-Based Test (CBT)</span>
                            designed to evaluate foundational knowledge and analytical skills.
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
                </Container>

                <Container>
                    <section className="subject-sections pb-5">
                        <h4 className="mb-3 text-center text-light">
                            General Aptitude, Subject Knowledge & Psychometric Analysis (60 Mins)
                        </h4>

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
                </Container>

            </div>

            {/* =======Eligibility criteria========== */}
            <section
                id="join"
                className="eligibility-section"
                style={{
                    backgroundImage: `
      linear-gradient(
        rgba(45, 57, 139, 0.75),
        rgba(45, 57, 139, 0.75)
      ),
      url(${im3})
    `
                }}
            >
                <div className="eligibility-content">
                    <h2 className='text-light'>Eligibility Criteria</h2>

                    <ul>
                        <li>
                            <strong>Nationality:</strong> Indian National / NRI / OCI / PIO.
                        </li>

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
                                <p className='fw-bold fs-5'>Registration</p>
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
                                <p className='fw-bold fs-5'> Fill Application</p>
                            </Card>
                        </Col>

                        <Col md={4} lg={2}>
                            <Card className="step-card d-flex  justify-content-center align-items-center border-top border-warning border-4">
                                <span className="step-number">3</span>
                                <p className='fw-bold fs-5'>Pay Registration Fee</p>
                            </Card>
                        </Col>

                        <Col md={4} lg={2}>
                            <Card className="step-card d-flex  justify-content-center align-items-center border-top border-warning border-4">
                                <span className="step-number">4</span>
                                <p className='fw-bold fs-5'>Upload Documents</p>

                            </Card>
                        </Col>

                        <Col md={4} lg={2}>
                            <Card className="step-card d-flex  justify-content-center align-items-center border-top border-warning border-4">
                                <span className="step-number">5</span>
                                <p className='fw-bold fs-5'>Print Acknowledgement.</p>

                            </Card>
                        </Col>
                    </Row>


                </Container>
            </section>


            <Container>
                <p className='text-center text-danger '><span className='fw-bold'>Important Disclaimer:</span> NGI has not authorized any third-party agents for admissions. All processes are conducted strictly through our official website.
                </p>
            </Container>


            {/* Footer */}
            <Footer />
        </div>
    )
}

export default LandingPage
