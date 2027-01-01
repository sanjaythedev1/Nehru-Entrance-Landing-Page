import React from 'react'
import './Footer.css'
import { Col, Container, Row } from 'react-bootstrap'
import { HashLink } from "react-router-hash-link";


const Footer = () => {
    return (
        <>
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
                                <li><HashLink smooth to="/#why-choose">
                                    Why Choose NGI
                                </HashLink></li>
                                <li><HashLink smooth to="/#exam-pattern">
                                    Exam Pattern
                                </HashLink></li>
                                <li><HashLink smooth to="/#join">
                                    Eligibility Criteria
                                </HashLink></li>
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
                        <p className='text-warning'>&copy; 2027 NGI Entrance. All rights reserved.</p>
                    </div>
                </Container>
            </footer>
        </>
    )
}

export default Footer
