// import React, { useState } from 'react';
// import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
// import { useFormValidation } from '../hooks/useFormValidation';
// import './auth.css';
// import { passwordResetRequest } from '../utils/api';
// import { Link } from 'react-router-dom';

// export default function ForgotPassword() {
//   // State management
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submissionAlert, setSubmissionAlert] = useState(null);
//   const [email, setEmail] = useState({ email: '' });
//   const [isEmailSent, setIsEmailSent] = useState(false);

//   // Form validation setup
//   const { errors, validate, handleChange } = useFormValidation({
//     email: { 
//       required: 'Email is required',
//       pattern: {
//         value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
//         message: 'Invalid email format'
//       }
//     }
//   });

//   // Handle input changes for email
//   const handleEmailInputChange = (e) => {
//     const { name, value } = e.target;
//     setEmail(prev => ({ ...prev, [name]: value }));
//     handleChange(name, value);
//   };

//   // Handle form submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (validate({ email: e.target.email.value })) {
//       setIsSubmitting(true);
//       // console.log(email); //to print json data
//       try {
//         const response = await passwordResetRequest(email);
//         console.log(response); //to print response
//         setIsEmailSent(true);
//         setSubmissionAlert({
//           type: 'success',
//           message: 'Password Reset Request submitted successfully. We have emailed you instructions to reset your password.'
//         });
//       } catch (error) {
//         if (error.status === 404) { 
//           setSubmissionAlert({
//             type: 'danger',
//             message: 'Email not registered ! Enter registered email'
//           });
//         } else {
//           setSubmissionAlert({
//             type: 'danger',
//             message: 'Password Reset Request failed.'|| error.detail 
//           });
//         }
//       } finally {
//         setIsSubmitting(false);
//       }
//     }
//   };

//   // Handle key press events
//   const handleKeyDown = (e) => {
//     if (e.key === 'Enter') {
//       e.preventDefault();
//       handleSubmit(e);
//     }
//   };

//   return (
//     <Container fluid className="d-flex justify-content-center align-items-center min-vh-100 auth-container">
//       <Card className="p-4 shadow auth-card">
//         <Card.Body>
//           <h2 className="text-center mb-4 auth-title">Forgotten your password?</h2>
//           <p className="text-center text-muted mb-4">
//             Enter your email address below, and we'll email instructions for setting a new one.
//           </p>

//           {submissionAlert && (
//             <Alert variant={submissionAlert.type} className="mb-3">
//               {submissionAlert.message}
//             </Alert>
//           )}

//           <Form onSubmit={handleSubmit}>
//             <Form.Group className="mb-3">
//               <Form.Label>Email</Form.Label>
//               <Form.Control
//                 type="email"
//                 name="email"
//                 onChange={handleEmailInputChange}
//                 onKeyDown={handleKeyDown}
//                 isInvalid={!!errors.email}
//                 placeholder="Enter your email"
//                 disabled={isEmailSent}
//               />
//               <Form.Control.Feedback type="invalid">
//                 {errors.email}
//               </Form.Control.Feedback>
//             </Form.Group>

//             <Button 
//               variant="primary" 
//               type="submit" 
//               className="w-100 mb-3 auth-button"
//               disabled={isSubmitting || isEmailSent}
//             >
//               {isSubmitting ? 'Submitting...' : isEmailSent ? 'Submitted' : 'Submit'}
//             </Button>
//           </Form>

//           <div className="text-center">
//             <Link to="/" className="text-decoration-none auth-link">
//               Back to Login
//             </Link>
//           </div>
//         </Card.Body>
//       </Card>
//     </Container>
//   );
// }

"use client"

import { useState, useRef } from "react"
import { Form, Button, Alert } from "react-bootstrap"
import { Link } from "react-router-dom"
import { CSSTransition } from "react-transition-group"
import { useFormValidation } from "../../hooks/useFormValidation" 
import { passwordResetRequest } from "../../utils/api" 
import "./auth.css"
import AuthHeader from "./AuthHeader" 
import AuthFooter from "./AuthFooter" 

export default function ForgotPassword() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionAlert, setSubmissionAlert] = useState(null)
  const [email, setEmail] = useState({ email: "" })
  const [isEmailSent, setIsEmailSent] = useState(false)
  const nodeRef = useRef(null)

  // Form validation setup
  const { errors, validate, handleChange } = useFormValidation({
    email: {
      required: "Email is required",
      pattern: {
        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        message: "Invalid email format",
      },
    },
  })

  // Handle input changes for email
  const handleEmailInputChange = (e) => {
    const { name, value } = e.target
    setEmail((prev) => ({ ...prev, [name]: value }))
    handleChange(name, value)
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (validate({ email: e.target.email.value })) {
      setIsSubmitting(true)
      try {
        const response = await passwordResetRequest(email)
        console.log(response);
        setIsEmailSent(true)
        setSubmissionAlert({
          type: "success",
          message:
            "Password Reset Request submitted successfully. We have emailed you instructions to reset your password.",
        })
      } catch (error) {
        if (error.status === 404) {
          setSubmissionAlert({
            type: "danger",
            message: "Email not registered! Enter registered email",
          })
        } else {
          setSubmissionAlert({
            type: "danger",
            message: "Password Reset Request failed." || error.detail,
          })
        }
      } finally {
        setIsSubmitting(false)
      }
    }
  }

  // Handle key press events
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault()
      handleSubmit(e)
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
                <img src="/images/forgotPassword.jpg" alt="Password reset" />
                <div className="auth-form-image-text">
                  <h3>Password Recovery</h3>
                  <p>We'll help you reset your password and regain access to your account</p>
                </div>
              </div>

              <div className="auth-form-content">
                <h2 className="auth-title">Forgot Your Password?</h2>
                <p className="auth-subtitle">
                  Enter your email address below, and we'll email instructions for setting a new one.
                </p>

                {submissionAlert && (
                  <Alert variant={submissionAlert.type} className="mb-3">
                    {submissionAlert.message}
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-4">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      onChange={handleEmailInputChange}
                      onKeyDown={handleKeyDown}
                      isInvalid={!!errors.email}
                      placeholder="Enter your email"
                      disabled={isEmailSent}
                    />
                    <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                  </Form.Group>

                  <Button
                    variant="primary"
                    type="submit"
                    className="w-100 mb-4 auth-button"
                    disabled={isSubmitting || isEmailSent}
                  >
                    {isSubmitting ? "Submitting..." : isEmailSent ? "Submitted" : "Submit"}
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
