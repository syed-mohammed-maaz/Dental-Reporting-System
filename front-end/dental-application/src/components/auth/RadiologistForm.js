// // RadiologistForm component for registering a new radiologist
// // This component handles form input, validation, and submission to the backend API
// import React, { useState, useEffect } from 'react';
// import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
// import { Link, useNavigate } from 'react-router-dom';
// import { useFormValidation } from '../hooks/useFormValidation';
// import { registerRadiologist } from '../utils/api';
// import './auth.css';

// export default function RadiologistForm() {
//   const navigate = useNavigate();
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submissionAlert, setSubmissionAlert] = useState(null);

//   const [formData, setFormData] = useState({
//     name: '',
//     profileType: 'practitioner',
//     email: '',
//     mobile: '',
//     password: '',
//     confirmPassword: '',
//     acceptTerms: false
//   });

//   // Form validation rules
//   // These rules define the requirements for each form field
//   const { errors, validate, handleChange } = useFormValidation({
//     name: { 
//       required: 'Name is required',
//       minLength: {
//         value: 3,
//         message: 'Name must be at least 3 characters'
//       },
//       maxLength: {
//         value: 100,
//         message: 'Name must be 100 characters or less'
//       }
//     },
//     profileType: { 
//       required: 'Profile type is required',
//       custom: (value) => ['practitioner', 'student'].includes(value) || 'Invalid profile type'
//     },
//     email: { 
//       required: 'Email is required',
//       pattern: {
//         value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
//         message: 'Invalid email format'
//       }
//     },
//     mobile: { 
//       required: 'Mobile number is required',
//       pattern: {
//         value: /^[0-9]{10}$/,
//         message: 'Mobile number must be 10 digits'
//       }
//     },
//     password: { 
//       required: 'Password is required',
//       minLength: {
//         value: 8,
//         message: 'Password must be at least 8 characters'
//       }
//     },
//     confirmPassword: { 
//       required: 'Please confirm your password',
//       custom: (value, data) => value === data.password || 'Passwords do not match'
//     },
//     acceptTerms: {
//       custom: (value) => value === true || 'You must accept the terms and conditions'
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

//   // Handle input changes and update form data
//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     if (name === 'mobile' && !/^\d*$/.test(value)) return;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));
//     handleChange(name, type === 'checkbox' ? checked : value);
//   };

//   // Handle form submission
//   // Validates form data and sends it to the backend API
//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (validate(formData)) {
//       setIsSubmitting(true);
//       try {
//         const { name, profileType, email, mobile, password } = formData;
//         const mobileNo=mobile; //server accepts mobile number
//         console.log({ name, profileType, email, mobileNo, password });
//         const response = await registerRadiologist({ name, profileType, email, mobileNo, password });
//         console.log("response",response)
//         setSubmissionAlert({
//           type: 'success',
//           message: 'Registration successful! Please login to your account to use the application.'
//         });
//         setTimeout(() => navigate('/'), 2000); // Redirect to login page after 2 seconds
//       } catch (error) {
//         setSubmissionAlert({
//           type: 'danger',
//           message: error.detail || 'Registration failed. Please try again.'
//         });
//       } finally {
//         setIsSubmitting(false);
//       }
//     }
//   };

//   // Handle key press events
//   // Allows tabbing through form fields
//   const handleKeyDown = (e) => {
//     if (e.key === 'Enter') {
//       e.preventDefault();
//       const form = e.target.form;
//       const index = Array.prototype.indexOf.call(form, e.target);
//       form.elements[index + 1]?.focus();
//     }
//   };

//   // Render the radiologist registration form
//   return (
//     <Container fluid className="d-flex justify-content-center align-items-center min-vh-100 auth-container">
//       <Card className="p-4 shadow auth-card registration-card">
//         <Card.Body>
//           <h2 className="text-center mb-4 auth-title">Register as Radiologist</h2>
//           <p className="text-center text-muted mb-4">Create your radiologist account</p>

//           {submissionAlert && (
//             <Alert variant={submissionAlert.type} className="mb-3">
//               {submissionAlert.message}
//             </Alert>
//           )}

//           <Form onSubmit={handleSubmit}>
//             <Form.Group className="mb-3">
//               <Form.Label>Name</Form.Label>
//               <Form.Control
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleInputChange}
//                 onKeyDown={handleKeyDown}
//                 isInvalid={!!errors.name}
//                 placeholder="Enter your name"
//               />
//               <Form.Control.Feedback type="invalid">
//                 {errors.name}
//               </Form.Control.Feedback>
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Radiologist Profile</Form.Label>
//               <div className="profile-toggle">
//                 <Form.Check
//                   type="radio"
//                   id="practitioner"
//                   name="profileType"
//                   value="practitioner"
//                   checked={formData.profileType === 'practitioner'}
//                   onChange={handleInputChange}
//                   label="Practitioner"
//                   className="mb-2"
//                 />
//                 <Form.Check
//                   type="radio"
//                   id="student"
//                   name="profileType"
//                   value="student"
//                   checked={formData.profileType === 'student'}
//                   onChange={handleInputChange}
//                   label="Student"
//                 />
//               </div>
//               {errors.profileType && <div className="text-danger small mt-1">{errors.profileType}</div>}
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Email</Form.Label>
//               <Form.Control
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleInputChange}
//                 onKeyDown={handleKeyDown}
//                 isInvalid={!!errors.email}
//                 placeholder="Enter email"
//               />
//               <Form.Control.Feedback type="invalid">
//                 {errors.email}
//               </Form.Control.Feedback>
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Mobile Number</Form.Label>
//               <Form.Control
//                 type="tel"
//                 name="mobile"
//                 value={formData.mobile}
//                 onChange={handleInputChange}
//                 onKeyDown={handleKeyDown}
//                 isInvalid={!!errors.mobile}
//                 placeholder="Enter mobile number"
//               />
//               <Form.Control.Feedback type="invalid">
//                 {errors.mobile}
//               </Form.Control.Feedback>
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Password</Form.Label>
//               <Form.Control
//                 type="password"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleInputChange}
//                 onKeyDown={handleKeyDown}
//                 isInvalid={!!errors.password}
//                 placeholder="Enter password"
//               />
//               <Form.Control.Feedback type="invalid">
//                 {errors.password}
//               </Form.Control.Feedback>
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Confirm Password</Form.Label>
//               <Form.Control
//                 type="password"
//                 name="confirmPassword"
//                 value={formData.confirmPassword}
//                 onChange={handleInputChange}
//                 onKeyDown={handleKeyDown}
//                 isInvalid={!!errors.confirmPassword}
//                 placeholder="Confirm password"
//               />
//               <Form.Control.Feedback type="invalid">
//                 {errors.confirmPassword}
//               </Form.Control.Feedback>
//             </Form.Group>

//             <Form.Group className="mb-4">
//               <Form.Check
//                 type="checkbox"
//                 name="acceptTerms"
//                 checked={formData.acceptTerms}
//                 onChange={handleInputChange}
//                 isInvalid={!!errors.acceptTerms}
//                 label="I accept the terms and conditions"
//               />
//               <Form.Control.Feedback type="invalid">
//                 {errors.acceptTerms}
//               </Form.Control.Feedback>
//             </Form.Group>

//             <Button 
//               variant="primary" 
//               type="submit" 
//               className="w-100 mb-3 auth-button"
//               disabled={isSubmitting}
//             >
//               {isSubmitting ? 'Registering...' : 'Register'}
//             </Button>

//             <div className="text-center">
//               <Link to="/" className="text-decoration-none auth-link">
//                 Already have an account? Sign In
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
import { Link, useNavigate } from "react-router-dom"
import { CSSTransition } from "react-transition-group"
import { useFormValidation } from "../../hooks/useFormValidation"
import { registerRadiologist } from "../../utils/api"
import "./auth.css"
import AuthHeader from "./AuthHeader"
import AuthFooter from "./AuthFooter"

export default function RadiologistForm() {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionAlert, setSubmissionAlert] = useState(null)
  const nodeRef = useRef(null)

  const [formData, setFormData] = useState({
    name: "",
    profileType: "practitioner",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  })

  // Form validation rules
  const { errors, validate, handleChange } = useFormValidation({
    name: {
      required: "Name is required",
      minLength: {
        value: 3,
        message: "Name must be at least 3 characters",
      },
      maxLength: {
        value: 100,
        message: "Name must be 100 characters or less",
      },
    },
    profileType: {
      required: "Profile type is required",
      custom: (value) => ["practitioner", "student"].includes(value) || "Invalid profile type",
    },
    email: {
      required: "Email is required",
      pattern: {
        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        message: "Invalid email format",
      },
    },
    mobile: {
      required: "Mobile number is required",
      pattern: {
        value: /^[0-9]{10}$/,
        message: "Mobile number must be 10 digits",
      },
    },
    password: {
      required: "Password is required",
      minLength: {
        value: 8,
        message: "Password must be at least 8 characters",
      },
    },
    confirmPassword: {
      required: "Please confirm your password",
      custom: (value, data) => value === data.password || "Passwords do not match",
    },
    acceptTerms: {
      custom: (value) => value === true || "You must accept the terms and conditions",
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

  // Handle input changes and update form data
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    if (name === "mobile" && !/^\d*$/.test(value)) return
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
    handleChange(name, type === "checkbox" ? checked : value)
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (validate(formData)) {
      setIsSubmitting(true)
      try {
        const { name, profileType, email, mobile, password } = formData
        const mobileNo = mobile // server accepts mobile number
        const response = await registerRadiologist({ name, profileType, email, mobileNo, password })
        setSubmissionAlert({
          type: "success",
          message: "Registration successful! Please login to your account to use the application.",
        })
        setTimeout(() => navigate("/"), 2000) // Redirect to login page after 2 seconds
      } catch (error) {
        setSubmissionAlert({
          type: "danger",
          message: error.detail || "Registration failed. Please try again.",
        })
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
                <img src="/images/img-1.jpg" alt="Radiologist" />
                <div className="auth-form-image-text">
                  <h3>Join as a Radiologist</h3>
                  <p>Become part of our professional network and provide expert diagnostic services</p>
                </div>
              </div>

              <div className="auth-form-content">
                <h2 className="auth-title">Register as Radiologist</h2>
                <p className="auth-subtitle">Create your radiologist account</p>

                {submissionAlert && (
                  <Alert variant={submissionAlert.type} className="mb-3">
                    {submissionAlert.message}
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      onKeyDown={handleKeyDown}
                      isInvalid={!!errors.name}
                      placeholder="Enter your name"
                    />
                    <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Radiologist Profile</Form.Label>
                    <div className="profile-toggle">
                      <Form.Check
                        type="radio"
                        id="practitioner"
                        name="profileType"
                        value="practitioner"
                        checked={formData.profileType === "practitioner"}
                        onChange={handleInputChange}
                        label="Practitioner"
                        className="mb-2"
                      />
                      <Form.Check
                        type="radio"
                        id="student"
                        name="profileType"
                        value="student"
                        checked={formData.profileType === "student"}
                        onChange={handleInputChange}
                        label="Student"
                      />
                    </div>
                    {errors.profileType && <div className="text-danger small mt-1">{errors.profileType}</div>}
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      onKeyDown={handleKeyDown}
                      isInvalid={!!errors.email}
                      placeholder="Enter email"
                    />
                    <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Mobile Number</Form.Label>
                    <Form.Control
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleInputChange}
                      onKeyDown={handleKeyDown}
                      isInvalid={!!errors.mobile}
                      placeholder="Enter mobile number"
                    />
                    <Form.Control.Feedback type="invalid">{errors.mobile}</Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      onKeyDown={handleKeyDown}
                      isInvalid={!!errors.password}
                      placeholder="Enter password"
                    />
                    <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Confirm Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      onKeyDown={handleKeyDown}
                      isInvalid={!!errors.confirmPassword}
                      placeholder="Confirm password"
                    />
                    <Form.Control.Feedback type="invalid">{errors.confirmPassword}</Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Check
                      type="checkbox"
                      name="acceptTerms"
                      checked={formData.acceptTerms}
                      onChange={handleInputChange}
                      isInvalid={!!errors.acceptTerms}
                      label="I accept the terms and conditions"
                    />
                    <Form.Control.Feedback type="invalid">{errors.acceptTerms}</Form.Control.Feedback>
                  </Form.Group>

                  <Button variant="primary" type="submit" className="w-100 mb-3 auth-button" disabled={isSubmitting}>
                    {isSubmitting ? "Registering..." : "Register"}
                  </Button>

                  <div className="text-center">
                    <Link to="/" className="auth-link">
                      Already have an account? Sign In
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
