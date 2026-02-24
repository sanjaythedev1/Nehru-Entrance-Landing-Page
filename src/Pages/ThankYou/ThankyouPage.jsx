import React from 'react'
import Header from '../../Components/Header/Header'
import Footer from '../../Components/Footer/Footer'
import { Card, Container, Row, Col, Button } from 'react-bootstrap'
import { CheckCircleFill } from 'react-bootstrap-icons'


const ThankyouPage = () => {
    return (
        <>
            {/* -------Header---------- */}
            <Header />
            <div
                className="d-flex align-items-center justify-content-center"
                style={{
                    minHeight: "100vh",
                    background: "linear-gradient(135deg, #e3f2fd, #ffffff)",
                }}
            >

                <Container>
                    <Row className="justify-content-center">
                        <Col xs={12} sm={10} md={8} lg={6}>
                            <Card className="text-center shadow-lg border-0 p-4 rounded-4">
                                <Card.Body>

                                    {/* Tick Icon */}
                                    <div className="mb-4">
                                        <CheckCircleFill
                                            size={80}
                                            color="#28a745"
                                        />
                                    </div>

                                    {/* Heading */}
                                    <h2 className="fw-bold mb-3">
                                        Thank You!
                                    </h2>

                                    {/* Content */}
                                    <p className="text-muted mb-4">
                                        Your form has been successfully submitted.
                                        We truly appreciate your time and interest.
                                        Our team will get back to you shortly with the next steps.
                                    </p>

                                    <div className=" d-grid flex-column flex-md-row justify-content-evenly align-items-center gap-2">

                                        {/* Optional Button */}
                                        <h6>Explore Our College</h6>
                                        <Button
                                            variant="outline-primary"
                                            href="https://www.nehrucolleges.com/"
                                            target="_blank"
                                        >

                                            <small><strong> Nehru Group of Instituition</strong></small>
                                        </Button>



                                    </div>

                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* ---------Footer----------- */}
            <Footer />


        </>
    )
}

export default ThankyouPage
