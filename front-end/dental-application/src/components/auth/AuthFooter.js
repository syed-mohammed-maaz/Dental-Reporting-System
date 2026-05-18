import { Container } from "react-bootstrap"
import "./auth.css"
import { Link } from "react-router-dom"

/**
 * AuthFooter Component
 *
 * This component renders the footer for authentication pages (login, registration, forgot password).
 * It displays copyright information and links to terms and privacy policy.
 */
const AuthFooter = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="auth-footer py-3 mt-auto">
      <Container className="text-center">
        <div className="mb-2">
          <Link to="/terms-of-service" className="text-decoration-none me-3 small">
            Terms of Service
          </Link>
          <Link to="/privacy-policy" className="text-decoration-none me-3 small">
            Privacy Policy
          </Link>
          <Link to="/contact-us" className="text-decoration-none small">
            Contact Us
          </Link>
        </div>
        <p className="text-muted small mb-0">&copy; {currentYear} Dental diagnosis and radiologist reporting system. All rights reserved.</p>
      </Container>
    </footer>
  )
}

export default AuthFooter
