"use client"


import { Container, Row, Col, Card, Breadcrumb } from "react-bootstrap"
import { Link } from "react-router-dom"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import AuthHeader from "../components/auth/AuthHeader" 
import AuthFooter from "../components/auth/AuthFooter" 

/**
 * Contact Us Page
 *
 * This component displays contact information and a contact form.
 */
const ContactUs = () => {
  
  // Contact information
  const contactInfo = [
    {
      icon: <MapPin size={24} className="text-primary" />,
      title: "Our Location",
      content: "123 Dental Plaza, Suite 500, San Francisco, CA 94103, USA",
    },
    {
      icon: <Phone size={24} className="text-primary" />,
      title: "Phone Number",
      content: "+1 (555) 123-4567",
    },
    {
      icon: <Mail size={24} className="text-primary" />,
      title: "Email Address",
      content: "contact@dentalsystem.com",
    },
    {
      icon: <Clock size={24} className="text-primary" />,
      title: "Business Hours",
      content: "Monday - Friday: 9:00 AM - 5:00 PM",
    },
  ]

  

  return (
    <div className="auth-page-container">
      <AuthHeader />

      <div className="bg-light py-4">
        <Container>
          <Breadcrumb>
            <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/" }}>
              Home
            </Breadcrumb.Item>
            <Breadcrumb.Item active>Contact Us</Breadcrumb.Item>
          </Breadcrumb>
        </Container>
      </div>

      {/* Hero Section */}
      <section className="bg-primary text-white py-5">
        <Container className="text-center">
          <h1 className="display-4 fw-bold mb-3">Get in Touch</h1>
          <p className="lead mb-0">We'd love to hear from you. Here's how you can reach us.</p>
        </Container>
      </section>

      {/* Contact Information */}
      <section className="py-5">
        <Container>
          <Row>
            {contactInfo.map((item, index) => (
              <Col key={index} md={6} lg={3} className="mb-4">
                <Card className="h-100 border-0 shadow-sm">
                  <Card.Body className="p-4 text-center">
                    <div className="mb-3">{item.icon}</div>
                    <h3 className="h5 mb-3">{item.title}</h3>
                    <p className="mb-0">{item.content}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

  

     

      {/* Call to Action */}
      <section className="py-5 bg-primary text-white text-center">
        <Container>
          <Row className="justify-content-center">
            <Col lg={8}>
              <h2 className="mb-4">Ready to Get Started?</h2>
              <p className="lead mb-4">
                Join thousands of dental clinics and radiologists who are already using our platform to improve patient
                care.
              </p>
              <div>
                <Link to="/register/dental" className="btn btn-light btn-lg me-3 mb-3 mb-md-0">
                  Register as Dental Clinic
                </Link>
                <Link to="/register/radiologist" className="btn btn-outline-light btn-lg">
                  Join as Radiologist
                </Link>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <AuthFooter />
    </div>
  )
}

export default ContactUs
