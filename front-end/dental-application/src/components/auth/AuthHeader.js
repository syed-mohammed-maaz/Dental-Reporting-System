import { Navbar, Container } from "react-bootstrap"
import { Link } from "react-router-dom"
import "./auth.css"

/**
 * AuthHeader Component
 *
 * This component renders the header for authentication pages (login, registration, forgot password).
 * It displays the application logo and name.
 */
const AuthHeader = () => {
  return (
    <Navbar className="auth-header py-3 shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <img
            src="/logo/diagnosis.png"
            alt="Dental Diagnosis System"
            height="40"
            className="me-2"
            onError={(e) => {
              e.target.onerror = null
              e.target.src = "https://via.placeholder.com/40x40?text=DDS"
            }}
          />
          {/* <span className="fw-bold text-primary">Dental Diagnosis And Radiologist Reporting System</span> */}
          <span className="fw-bold text-primary">DENTAL DIAGNOSIS AND RADIOLOGIST REPORTING SYSTEM</span>
        </Navbar.Brand>
        <div className="ms-auto d-none d-md-block">
          <span className="text-muted">Need help? </span>
          <a href="mailto:support@dentalsystem.com" className="text-decoration-none">
            support@dentalsystem.com
          </a>
        </div>
      </Container>
    </Navbar>
  )
}

export default AuthHeader
