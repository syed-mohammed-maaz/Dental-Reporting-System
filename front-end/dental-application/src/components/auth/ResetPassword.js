
// import React, { useState, useEffect } from 'react';
// import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import { useFormValidation } from '../hooks/useFormValidation';
// import './auth.css';
// import { passwordReset } from '../utils/api';

// export default function ResetPassword() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const [token, setToken] = useState('');
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submissionAlert, setSubmissionAlert] = useState(null);

//   const [formData, setFormData] = useState({
//     newPassword: '',
//     confirmPassword: '',
//   });

//   // Extract token from URL on component mount
//   useEffect(() => {
//     const queryParams = new URLSearchParams(location.search);
//     const tokenFromUrl = queryParams.get('token');
//     if (tokenFromUrl) {
//       setToken(tokenFromUrl);
//     }
//   }, [location]);

//   // Form validation setup
//   const { errors, validate, handleChange } = useFormValidation({
//     newPassword: { 
//       required: 'New password is required',
//       minLength: {
//         value: 8,
//         message: 'Password must be at least 8 characters'
//       }
//     },
//     confirmPassword: { 
//       required: 'Please confirm your new password',
//       custom: (value, data) => value === data.newPassword || 'Passwords do not match'
//     }
//   });

//   // Clear submission alert after 5 seconds
//   useEffect(() => {
//     if (submissionAlert) {
//       const timer = setTimeout(() => {
//         setSubmissionAlert(null);
//       }, 5000);
//       return () => clearTimeout(timer);
//     }
//   }, [submissionAlert]);

//   // Handle input changes
//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//     handleChange(name, value);
//   };

//   // Handle form submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     // console.log({ token, newPassword: formData.newPassword }); //to print json data
    
//     if (validate(formData)) {
//       setIsSubmitting(true);
//       try {
//         const response = await passwordReset({ token, newPassword: formData.newPassword });
//         console.log(response); //to print response
//         setSubmissionAlert({
//           type: 'success',
//           message: 'Password reset successfully!'
//         });
//         setTimeout(() => navigate('/'), 4000); // Redirect to login page after 4 seconds
//       } catch (error) {
//         let errorMessage ;
//         if (error.status === 400) {
//           errorMessage = 'Password reset failed. Please try again.';
//         } else if (error.message) {
//           errorMessage = error.message;
//         }
//         setSubmissionAlert({ type: 'danger', message: errorMessage });
//       } finally {
//         setIsSubmitting(false);
//       }
//     }
//   };

//   // Handle key press events
//   const handleKeyDown = (e) => {
//     if (e.key === 'Enter') {
//       e.preventDefault();
//       const form = e.target.form;
//       const index = Array.prototype.indexOf.call(form, e.target);
//       form.elements[index + 1]?.focus();
//     }
//   };

//   return (
//     <Container fluid className="d-flex justify-content-center align-items-center min-vh-100 auth-container">
//       <Card className="p-4 shadow auth-card">
//         <Card.Body>
//           <h2 className="text-center mb-4 auth-title">Reset Password</h2>
//           <p className="text-center text-muted mb-4">Enter your new password below</p>

//           {submissionAlert && (
//             <Alert variant={submissionAlert.type} className="mb-3">
//               {submissionAlert.message}
//             </Alert>
//           )}

//           <Form onSubmit={handleSubmit}>
//             <Form.Group className="mb-3">
//               <Form.Label>New Password</Form.Label>
//               <Form.Control
//                 type="password"
//                 name="newPassword"
//                 value={formData.newPassword}
//                 onChange={handleInputChange}
//                 onKeyDown={handleKeyDown}
//                 isInvalid={!!errors.newPassword}
//                 placeholder="Enter new password"
//               />
//               <Form.Control.Feedback type="invalid">
//                 {errors.newPassword}
//               </Form.Control.Feedback>
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Confirm New Password</Form.Label>
//               <Form.Control
//                 type="password"
//                 name="confirmPassword"
//                 value={formData.confirmPassword}
//                 onChange={handleInputChange}
//                 onKeyDown={handleKeyDown}
//                 isInvalid={!!errors.confirmPassword}
//                 placeholder="Confirm new password"
//               />
//               <Form.Control.Feedback type="invalid">
//                 {errors.confirmPassword}
//               </Form.Control.Feedback>
//             </Form.Group>

//             <Button 
//               variant="primary" 
//               type="submit" 
//               className="w-100 mb-3 auth-button"
//               disabled={isSubmitting}
//             >
//               {isSubmitting ? 'Resetting...' : 'Reset Password'}
//             </Button>

//             <div className="text-center">
//               <Link to="/" className="text-decoration-none auth-link">
//                 Back to Login
//               </Link>
//             </div>
//           </Form>
//         </Card.Body>
//       </Card>
//     </Container>
//   );
// }

"use client"

import { useState, useEffect, useRef } from "react"
import { Form, Button, Alert } from "react-bootstrap"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { CSSTransition } from "react-transition-group"
import { useFormValidation } from "../../hooks/useFormValidation"
import { passwordReset, resetPassword } from "../../utils/api"
import "./auth.css"
import AuthHeader from "./AuthHeader"
import AuthFooter from "./AuthFooter"

export default function ResetPassword() {
  const location = useLocation()
  const navigate = useNavigate()
  const [token, setToken] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionAlert, setSubmissionAlert] = useState(null)
  const nodeRef = useRef(null)

  const [formData, setFormData] = useState({
    newPassword: "",
    confirmPassword: "",
  })

  // Extract token from URL on component mount
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search)
    const tokenFromUrl = queryParams.get("token")
    if (tokenFromUrl) {
      setToken(tokenFromUrl)
    }
  }, [location])

  // Form validation setup
  const { errors, validate, handleChange } = useFormValidation({
    newPassword: {
      required: "New password is required",
      minLength: {
        value: 8,
        message: "Password must be at least 8 characters",
      },
    },
    confirmPassword: {
      required: "Please confirm your new password",
      custom: (value, data) => value === data.newPassword || "Passwords do not match",
    },
  })

  // Clear submission alert after 5 seconds
  useEffect(() => {
    if (submissionAlert) {
      const timer = setTimeout(() => {
        setSubmissionAlert(null)
      }, 5000)
      return () => clearTimeout(timer)
    }
  }, [submissionAlert])

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    handleChange(name, value)
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (validate(formData)) {
      setIsSubmitting(true)
      try {
        const response = await passwordReset({ token, newPassword: formData.newPassword })
        setSubmissionAlert({
          type: "success",
          message: "Password reset successfully!",
        })
        setTimeout(() => navigate("/"), 4000) // Redirect to login page after 4 seconds
      } catch (error) {
        let errorMessage
        if (error.status === 400) {
          errorMessage = "Password reset failed. Please try again."
        } else if (error.message) {
          errorMessage = error.message
        }
        setSubmissionAlert({ type: "danger", message: errorMessage })
      } finally {
        setIsSubmitting(false)
      }
    }
  }

  // Handle key press events
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault()
      const form = e.target.form
      const index = Array.prototype.indexOf.call(form, e.target)
      form.elements[index + 1]?.focus()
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
                <img src="/images/reset.jpg" alt="Reset password" />
                <div className="auth-form-image-text">
                  <h3>Set New Password</h3>
                  <p>Create a strong password to secure your account</p>
                </div>
              </div>

              <div className="auth-form-content">
                <h2 className="auth-title">Reset Password</h2>
                <p className="auth-subtitle">Enter your new password below</p>

                {submissionAlert && (
                  <Alert variant={submissionAlert.type} className="mb-3">
                    {submissionAlert.message}
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>New Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleInputChange}
                      onKeyDown={handleKeyDown}
                      isInvalid={!!errors.newPassword}
                      placeholder="Enter new password"
                    />
                    <Form.Control.Feedback type="invalid">{errors.newPassword}</Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label>Confirm New Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      onKeyDown={handleKeyDown}
                      isInvalid={!!errors.confirmPassword}
                      placeholder="Confirm new password"
                    />
                    <Form.Control.Feedback type="invalid">{errors.confirmPassword}</Form.Control.Feedback>
                  </Form.Group>

                  <Button variant="primary" type="submit" className="w-100 mb-3 auth-button" disabled={isSubmitting}>
                    {isSubmitting ? "Resetting..." : "Reset Password"}
                  </Button>

                  <div className="text-center">
                    <Link to="/" className="auth-link">
                      Back to Login
                    </Link>
                  </div>
                </Form>
              </div>
            </div>
          </div>
        </CSSTransition>
      </div>

      <AuthFooter />
    </div>
  )
}
