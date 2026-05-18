import { Container, Row, Col, Card, Breadcrumb } from "react-bootstrap"
import { Link } from "react-router-dom"
import AuthHeader from "../components/auth/AuthHeader" 
import AuthFooter from "../components/auth/AuthFooter" 

/**
 * Privacy Policy Page
 *
 * This component displays the privacy policy for the application.
 */
const PrivacyPolicy = () => {
  return (
    <div className="auth-page-container">
      <AuthHeader />

      <div className="bg-light py-4">
        <Container>
          <Breadcrumb>
            <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/" }}>
             Back
            </Breadcrumb.Item>
            <Breadcrumb.Item active>Privacy Policy</Breadcrumb.Item>
          </Breadcrumb>
        </Container>
      </div>

      <Container className="py-5">
        <Row className="justify-content-center">
          <Col lg={10}>
            <Card>
              <Card.Body className="p-4 p-md-5">
                <h1 className="mb-4">Privacy Policy</h1>

                <section className="mb-4">
                  <h2 className="h4 mb-3">1. Introduction</h2>
                  <p>
                    At Dental Diagnosis And Radiologist Reporting System, we take your privacy seriously. This Privacy Policy explains how we
                    collect, use, disclose, and safeguard your information when you use our service. Please read this
                    policy carefully.
                  </p>
                </section>

                <section className="mb-4">
                  <h2 className="h4 mb-3">2. Information We Collect</h2>
                  <p>We collect several types of information from and about users of our service, including:</p>
                  <ul>
                    <li>
                      <strong>Personal Information:</strong> Name, email address, phone number, and professional
                      credentials.
                    </li>
                    <li>
                      <strong>Dental Clinic Information:</strong> Clinic name, address, and contact details.
                    </li>
                    <li>
                      <strong>Patient Information:</strong> Patient identifiers, dental images, and diagnostic
                      information.
                    </li>
                    <li>
                      <strong>Usage Data:</strong> Information about how you use our service, including log data, device
                      information, and cookies.
                    </li>
                  </ul>
                </section>

                <section className="mb-4">
                  <h2 className="h4 mb-3">3. How We Use Your Information</h2>
                  <p>We use the information we collect for various purposes, including:</p>
                  <ul>
                    <li>To provide and maintain our service</li>
                    <li>To process and manage case submissions and diagnostic reports</li>
                    <li>To notify you about changes to our service</li>
                    <li>To provide customer support</li>
                    <li>To gather analysis or valuable information to improve our service</li>
                    <li>To monitor the usage of our service</li>
                    <li>To detect, prevent, and address technical issues</li>
                  </ul>
                </section>

                <section className="mb-4">
                  <h2 className="h4 mb-3">4. Data Security</h2>
                  <p>
                    We implement appropriate technical and organizational measures to protect the security of your
                    personal information. However, please be aware that no method of transmission over the Internet or
                    method of electronic storage is 100% secure.
                  </p>
                  <p>
                    All patient data is encrypted both in transit and at rest. We use industry-standard encryption
                    protocols and regularly update our security measures to ensure the highest level of protection.
                  </p>
                </section>

                <section className="mb-4">
                  <h2 className="h4 mb-3">5. Data Retention</h2>
                  <p>
                    We will retain your personal information only for as long as is necessary for the purposes set out
                    in this Privacy Policy. We will retain and use your information to the extent necessary to comply
                    with our legal obligations, resolve disputes, and enforce our policies.
                  </p>
                  <p>
                    Patient data is retained in accordance with applicable healthcare regulations and laws regarding
                    medical records.
                  </p>
                </section>

                <section className="mb-4">
                  <h2 className="h4 mb-3">6. Disclosure of Data</h2>
                  <p>We may disclose your personal information in the following situations:</p>
                  <ul>
                    <li>
                      <strong>To Service Providers:</strong> We may share your information with third-party service
                      providers who perform services on our behalf.
                    </li>
                    <li>
                      <strong>For Business Transfers:</strong> We may share or transfer your information in connection
                      with a merger, acquisition, or sale of all or a portion of our assets.
                    </li>
                    <li>
                      <strong>With Your Consent:</strong> We may disclose your personal information for any other
                      purpose with your consent.
                    </li>
                    <li>
                      <strong>Legal Requirements:</strong> We may disclose your information if required to do so by law
                      or in response to valid requests by public authorities.
                    </li>
                  </ul>
                </section>

                <section className="mb-4">
                  <h2 className="h4 mb-3">7. Your Data Protection Rights</h2>
                  <p>
                    Depending on your location, you may have certain rights regarding your personal information,
                    including:
                  </p>
                  <ul>
                    <li>The right to access, update, or delete your information</li>
                    <li>The right to rectification (to correct inaccurate information)</li>
                    <li>The right to object to our processing of your personal information</li>
                    <li>The right to restriction of processing of your personal information</li>
                    <li>The right to data portability</li>
                    <li>The right to withdraw consent</li>
                  </ul>
                </section>

                <section className="mb-4">
                  <h2 className="h4 mb-3">8. Children's Privacy</h2>
                  <p>
                    Our service is not intended for use by children under the age of 18. We do not knowingly collect
                    personally identifiable information from children under 18. If you are a parent or guardian and you
                    are aware that your child has provided us with personal information, please contact us.
                  </p>
                </section>

                <section className="mb-4">
                  <h2 className="h4 mb-3">9. Changes to This Privacy Policy</h2>
                  <p>
                    We may update our Privacy Policy from time to time. We will notify you of any changes by posting the
                    new Privacy Policy on this page and updating the "Last updated" date. You are advised to review this
                    Privacy Policy periodically for any changes.
                  </p>
                </section>

                <section className="mb-4">
                  <h2 className="h4 mb-3">10. Contact Us</h2>
                  <p>If you have any questions about this Privacy Policy, please contact us:</p>
                  <ul>
                    <li>
                      By email: <a href="mailto:privacy@dentalsystem.com">privacy@dentalsystem.com</a>
                    </li>
                    <li>
                      By visiting the <Link to="/contact">Contact Us</Link> page on our website
                    </li>
                  </ul>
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

export default PrivacyPolicy
