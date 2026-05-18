// import React from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { Container, Card, Button } from 'react-bootstrap';
// import { Hospital, UserCog } from 'lucide-react';
// import './auth.css';

// const ROLES = {
//   DENTAL: 'dental',
//   RADIOLOGIST: 'radiologist'
// };

// export default function RoleSelection() {
//   const navigate = useNavigate();

//   const handleRoleSelect = (role) => {
//     if (Object.values(ROLES).includes(role)) {
//       navigate(`/register/${role}`);
//     }
//   };

//   return (
//     <Container fluid className="d-flex justify-content-center align-items-center min-vh-100 auth-container">
//       <Card className="p-4 shadow auth-card">
//         <Card.Body>
//           <h2 className="text-center mb-4 auth-title">Choose Your Role</h2>
//           <p className="text-center text-muted mb-4">Select your role to create an account</p>

//           <div className="d-flex flex-column gap-3 mb-4">
//             <Button 
//               onClick={() => handleRoleSelect(ROLES.DENTAL)}
//               className="role-button p-4 d-flex align-items-center"
//             >
//               <Hospital className="me-3" size={24} />
//               <div className="text-start">
//                 <h5 className="mb-1">Dental Clinic</h5>
//                 <small className="text-muted">Register your dental clinic</small>
//               </div>
//             </Button>

//             <Button 
//               onClick={() => handleRoleSelect(ROLES.RADIOLOGIST)}
//               className="role-button p-4 d-flex align-items-center"
//             >
//               <UserCog className="me-3" size={24} />
//               <div className="text-start">
//                 <h5 className="mb-1">Radiologist</h5>
//                 <small className="text-muted">Register as a radiologist</small>
//               </div>
//             </Button>
//           </div>

//           <div className="text-center">
//             <Link to="/" className="text-decoration-none auth-link">
//               Already have an account? Sign In
//             </Link>
//           </div>
//         </Card.Body>
//       </Card>
//     </Container>
//   );
// }

"use client"

import { useRef } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Button } from "react-bootstrap"
import { CSSTransition } from "react-transition-group"
import { Hospital, UserCog } from "lucide-react"
import "./auth.css"
import AuthHeader from "./AuthHeader"
import AuthFooter from "./AuthFooter"

const ROLES = {
  DENTAL: "dental",
  RADIOLOGIST: "radiologist",
}

export default function RoleSelection() {
  const navigate = useNavigate()
  const nodeRef = useRef(null)

  const handleRoleSelect = (role) => {
    if (Object.values(ROLES).includes(role)) {
      navigate(`/register/${role}`)
    }
  }

  return (
    <div className="auth-page-container">
      <AuthHeader />

      <div className="auth-content">
        <CSSTransition in={true} appear={true} timeout={300} classNames="fade" nodeRef={nodeRef}>
          <div ref={nodeRef} className="auth-form-container">
            <div className="auth-form-row">
              <div className="auth-form-image">
                <img src="/images/dent.png" alt="Dental care" />
                <div className="auth-form-image-text">
                  <h3>Join Our Platform</h3>
                  <p>Select your role to create an account and get started with our dental diagnosis system</p>
                </div>
              </div>

              <div className="auth-form-content">
                <h2 className="auth-title">Choose Your Role</h2>
                <p className="auth-subtitle">Select your role to create an account</p>

                <div className="d-flex flex-column gap-3 mb-4">
                  <Button
                    onClick={() => handleRoleSelect(ROLES.DENTAL)}
                    className="role-button p-4 d-flex align-items-center"
                  >
                    <Hospital className="me-3" size={24} />
                    <div className="text-start">
                      <h5 className="mb-1">Dental Clinic</h5>
                      <small className="text-muted">Register your dental clinic</small>
                    </div>
                  </Button>

                  <Button
                    onClick={() => handleRoleSelect(ROLES.RADIOLOGIST)}
                    className="role-button p-4 d-flex align-items-center"
                  >
                    <UserCog className="me-3" size={24} />
                    <div className="text-start">
                      <h5 className="mb-1">Radiologist</h5>
                      <small className="text-muted">Register as a radiologist</small>
                    </div>
                  </Button>
                </div>

                <div className="text-center mt-4">
                  <Link to="/" className="auth-link">
                    Already have an account? Sign In
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </CSSTransition>
      </div>

      <AuthFooter />
    </div>
  )
}
