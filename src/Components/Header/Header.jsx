import React, { useState } from 'react'
import { Badge, Col, Container, Row } from 'react-bootstrap'
import './Header.css'
const Header = () => {
    const [scrollY, setScrollY] = useState(0)
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <>
            <header className="sticky-header">
                <Container fluid className="header-content">
                    <Row className="align-items-center justify-content-between w-100">
                        {/* Logo */}
                        <Col xs={6} md={4} className="logo-section">
                            <img src="./ngilFull.png" alt="Logo" />
                        </Col>

                        {/* Contact Section for Desktop */}
                        <Col xs={6} md={8} className="contact-section desktop-contact d-none d-md-flex">
                            <div className="contact-items">
                                {/* Phone */}
                                <a className="contact-item" aria-label="Call us">
                                    <i className="fas fa-phone text-primary"></i>
                                    <span className="contact-text text-dark ">+919656000005
                                       
                                    </span>
                                </a>

                                {/* Email */}
                                <a
                                    href="mailto:admissionenquiry@nehrucolleges.com"
                                    className="contact-item"
                                    aria-label="Email us"
                                >
                                    <i className="fas fa-envelope text-danger"></i>
                                    <span className="contact-text text-dark "> Email
                                        
                                    </span>
                                </a>
                            </div>
                        </Col>

                        {/* Hamburger for Mobile */}
                        <Col xs={6} className="menu-icon-section d-md-none">
                            <button
                                className="menu-toggle"
                                onClick={() => setMenuOpen(!menuOpen)}
                                aria-label="Toggle menu"
                            >
                                <i className={`fas ${menuOpen ? "fa-times" : "fa-bars"}`}></i>
                            </button>
                        </Col>

                        {/* Mobile Contact Menu */}
                        <Col xs={12} className={`contact-section mobile-menu ${menuOpen ? "open" : ""} d-md-none`}>
                            <div className="contact-items">
                                <a className="contact-item">
                                    <i className="fas fa-phone text-primary"></i>
                                    <span className="contact-text text-dark "> +919656000005

                                    </span>
                                </a>

                                <a href="mailto:admissionenquiry@nehrucolleges.com" className="contact-item">
                                    <i className="fas fa-envelope text-danger"></i>
                                    <span className="contact-text text-dark "> Email

                                    </span>
                                </a>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </header>
        </>
    )
}

export default Header
