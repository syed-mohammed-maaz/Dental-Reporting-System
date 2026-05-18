import React from "react"
import { Container, Row, Col, Card, Breadcrumb } from "react-bootstrap"
import { Link } from "react-router-dom"
import AuthHeader from "../components/auth/AuthHeader"
import AuthFooter from "../components/auth/AuthFooter"

/**
 * Terms of Service Page
 * 
 * This component displays the terms of service for the application.
 */
const TermsOfService = () => {
  return (
    <div className="auth-page-container">
      <AuthHeader />
      
      <div className="bg-light py-4">
        <Container>
          <Breadcrumb>
            <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/" }}>Back</Breadcrumb.Item>
            <Breadcrumb.Item active>Terms of Service</Breadcrumb.Item>
          </Breadcrumb>
        </Container>
      </div>
      
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col lg={10}>
            <Card>
              <Card.Body className="p-4 p-md-5">
                <h1 className="mb-4">Terms of Service</h1>
                
                <section className="mb-4">
                  <h2 className="h4 mb-3">1. Acceptance of Terms</h2>
                  <p>
                    By accessing or using the Dental Diagnosis And Radiologist Reporting System, you agree to be bound by these Terms of Service. 
                    If you do not agree to all the terms and conditions, you must not access or use the service.
                  </p>
                </section>
                
                <section className="mb-4">
                  <h2 className="h4 mb-3">2. Description of Service</h2>
                  <p>
                    The Dental Diagnosis System provides a platform for dental clinics to submit cases for radiological 
                    diagnosis and for radiologists to review and provide diagnostic reports. The service includes case 
                    submission, assignment, review, and reporting functionalities.
                  </p>
                </section>
                
                <section className="mb-4">
                  <h2 className="h4 mb-3">3. User Accounts</h2>
                  <p>
                    To use certain features of the service, you must register for an account. You are responsible for 
                    maintaining the confidentiality of your account credentials and for all activities that occur under 
                    your account. You agree to notify us immediately of any unauthorized use of your account.
                  </p>
                </section>
                
                <section className="mb-4">
                  <h2 className="h4 mb-3">4. User Responsibilities</h2>
                  <p>
                    You agree to use the service in compliance with all applicable laws and regulations. You are 
                    responsible for the accuracy and completeness of all information and content you submit through 
                    the service.
                  </p>
                  <p>
                    As a dental clinic, you are responsible for obtaining proper patient consent for sharing diagnostic 
                    information through the service. As a radiologist, you are responsible for providing accurate and 
                    professional diagnostic reports.
                  </p>
                </section>
                
                <section className="mb-4">
                  <h2 className="h4 mb-3">5. Privacy and Data Protection</h2>
                  <p>
                    We take the privacy and security of patient data seriously. All patient data submitted through the 
                    service is encrypted and stored securely. We do not share patient data with third parties except as 
                    required to provide the service or as required by law.
                  </p>
                  <p>
                    For more information on how we collect, use, and protect your data, please see our 
                    <Link to="/privacy-policy" className="mx-1">Privacy Policy</Link>.
                  </p>
                </section>
                
                <section className="mb-4">
                  <h2 className="h4 mb-3">6. Intellectual Property</h2>
                  <p>
                    The service and its original content, features, and functionality are owned by the Dental Diagnosis 
                    System and are protected by international copyright, trademark, patent, trade secret, and other 
                    intellectual property laws.
                  </p>
                </section>
                
                <section className="mb-4">
                  <h2 className="h4 mb-3">7. Limitation of Liability</h2>
                  <p>
                    The Dental Diagnosis System is provided "as is" without warranties of any kind, either express or 
                    implied. In no event shall the Dental Diagnosis System be liable for any damages arising out of the 
                    use or inability to use the service.
                  </p>
                </section>
                
                <section className="mb-4">
                  <h2 className="h4 mb-3">8. Changes to Terms</h2>
                  <p>
                    We reserve the right to modify these terms at any time. We will provide notice of significant changes 
                    by posting the new terms on the service. Your continued use of the service after such changes 
                    constitutes your acceptance of the new terms.
                  </p>
                </section>
                
                <section className="mb-4">
                  <h2 className="h4 mb-3">9. Contact Information</h2>
                  <p>
                    If you have any questions about these Terms, please contact us at:
                    <a href="mailto:support@dentalsystem.com" className="ms-1">support@dentalsystem.com</a>
                  </p>
                </section>
                
                <div className="mt-5 text-muted">
                  <p>Last updated: April 15, 2023</p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      
      <AuthFooter />
    </div>
  )
}

export default TermsOfService
