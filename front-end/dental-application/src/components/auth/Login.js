// // Import necessary dependencies and components
// import React, { useState, useRef, useEffect } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
// import { useAuth } from '../contexts/AuthContext';
// import { useFormValidation } from '../hooks/useFormValidation';
// import OtpInput from './OtpInput';
// import { CSSTransition } from 'react-transition-group';
// import { loginWithEmail, loginWithMobile, requestOtp } from '../utils/api';
// import './auth.css';
// import DashboardFooter from './dashboards/DashboardFooter';
// import DashboardHeader from './dashboards/DashboardHeader';
// import AuthFooter from './auth/AuthFooter';
// import AuthHeader from './auth/AuthHeader';

// export default function Login() {
//   // State variables for managing the login form
//   const [activeTab, setActiveTab] = useState('email'); // Tracks the active login method (email or mobile)
//   const [emailFormData, setEmailFormData] = useState({ email: '', password: '' }); // Stores email login form data
//   const [mobileFormData, setMobileFormData] = useState({ mobile: '' }); // Stores mobile login form data
//   // const [otpRequestStatus, setOtpRequestStatus] = useState(''); // Tracks the status of OTP request
//   const [isOtpRequested, setIsOtpRequested] = useState(false); // Indicates if OTP has been requested
//   const [submissionAlert, setSubmissionAlert] = useState(null); // Stores alert messages for form submission
//   const [otp, setOtp] = useState(''); // Stores the entered OTP
//   const [resendCooldown, setResendCooldown] = useState(0); // Cooldown timer for OTP resend
//   const [canEditMobile, setCanEditMobile] = useState(true); // Controls whether mobile number can be edited

//   // Custom hook for authentication
//   const { login, isLoading, setIsLoading } = useAuth();
//   // isLoading is used to disable the login button and show loading state during authentication

//   const navigate = useNavigate(); // Hook for programmatic navigation

//   // Refs for form elements
//   const emailRef = useRef(null);
//   const passwordRef = useRef(null);
//   const mobileRef = useRef(null);
//   const nodeRef = useRef(null); // Ref for CSSTransition

//   // Form validation for email login
//   const emailValidation = useFormValidation({
//     email: { 
//       required: 'Email is required',
//       pattern: {
//         value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
//         message: 'Invalid email format'
//       }
//     },
//     password: { 
//       required: 'Password is required',
//       minLength: {
//         value: 8,
//         message: 'Password must be at least 8 characters'
//       }
//     }
//   });

//   // Form validation for mobile login
//   const mobileValidation = useFormValidation({
//     mobile: { 
//       required: 'Mobile number is required',
//       pattern: {
//         value: /^[0-9]{10}$/,
//         message: 'Mobile number must be 10 digits'
//       }
//     },
//     otp: {
//       required: 'OTP is required',
//       pattern: {
//         value: /^[0-9]{4}$/,
//         message: 'OTP must be 4 digits'
//       }
//     }
//   });

//   // Effect to clear submission alert after 5 seconds
//   useEffect(() => {
//     if (submissionAlert) {
//       const timer = setTimeout(() => {
//         setSubmissionAlert(null);
//       }, 5000);
//       return () => clearTimeout(timer);
//     }
//   }, [submissionAlert]);

//   // Effect to manage resend cooldown timer
//   useEffect(() => {
//     let timer;
//     if (resendCooldown > 0) {
//       timer = setInterval(() => {
//         setResendCooldown((prev) => prev - 1);
//       }, 1000);
//     }
//     return () => clearInterval(timer);
//   }, [resendCooldown]);

//   // Handle email login submission
//   const handleEmailLogin = async (e) => {
//     e.preventDefault();
//     if (emailValidation.validate(emailFormData)) {
//       setIsLoading(true); // Set loading state to true during authentication
//       try {
//         const response = await loginWithEmail(emailFormData);
//         if (response.success) {
//           const userData = {
//             ...response,
//             email: emailFormData.email,
//             role: response.message.toLowerCase(),
        
//           }
//           // Store login timestamp (in milliseconds)
//           localStorage.setItem("loginTime", Date.now());
//           console.log(Date.now())
//           login(userData); // Update auth context with user data
//           navigate(`/dashboard/${userData.role}`); // Redirect to appropriate dashboard
//         } else {
//           throw new Error(response.message || 'Login failed');
//         }
//       } catch (error) {
//         // Handle different error scenarios
//         let errorMessage = 'Login failed. Please try again.';
//         if (error) {
//           if (error.status === 404) {
//             errorMessage = 'Email not registered. Please check your email or sign up.';
//           } else if (error.status === 401) {
//             errorMessage = 'Invalid password. Please try again.';
//           } 
//         } else if (error.message) {
//           errorMessage = error.message;
//         }
//         setSubmissionAlert({ type: 'danger', message: errorMessage });
//       }
//        finally {
//         setIsLoading(false); // Reset loading state after authentication attempt
//       }
//     }
//   };

//   // Handle mobile login submission
//   const handleMobileLogin = async (e) => {
//     e.preventDefault();
//     if (mobileValidation.validate({ mobile: mobileFormData.mobile, otp })){
//       const mobileNo = mobileFormData.mobile;
//       console.log({mobileNo:mobileNo,otp});
//       setIsLoading(true); // Set loading state to true during authentication
//       try {
//         const response = await loginWithMobile({mobileNo:mobileNo,otp});
//         console.log(response);
//         if (response.success) {
//           const userData = {
//             ...response,
//             email: response.email || mobileFormData.mobile, // Use mobile as fallback if email not provided
//             role: response.message.toLowerCase(),
//           }

//           // Store login timestamp (in milliseconds)
//           localStorage.setItem("loginTime", Date.now());
//           console.log(Date.now())
//           login(userData); // Update auth context with user data
//           navigate(`/dashboard/${userData.role}`); // Redirect to appropriate dashboard
//         } else {
//           throw new Error(response.message || 'Login failed');
//         }
//       } catch (error) {
//         // Handle different error scenarios
//         let errorMessage = 'Login failed. Please try again.';
//         if (error) {
//           if (error.status === 404) {
//             errorMessage = 'Mobile number not registered. Please check your mobile number or sign up.';
//           } else if (error.status === 401) {
//             errorMessage = 'Invalid or expired Otp. Please try again.';
//           } 
//         } else if (error.message) {
//           errorMessage = error.message;
//         }
//         setSubmissionAlert({ type: 'danger', message: errorMessage });
//       }
//        finally {
//         setIsLoading(false); // Reset loading state after authentication attempt
//       }
//     }
//   };

//   // Handle input changes for email login form
//   const handleEmailInputChange = (e) => {
//     const { name, value } = e.target;
//     setEmailFormData(prev => ({ ...prev, [name]: value }));
//     emailValidation.handleChange(name, value);
//   };

//   // Handle input changes for mobile login form
//   const handleMobileInputChange = (e) => {
//     const { name, value } = e.target;
//     if (name === 'mobile' && !/^\d*$/.test(value)) return; // Allow only numeric input for mobile
//     setMobileFormData(prev => ({ ...prev, [name]: value }));
//     mobileValidation.handleChange(name, value);
//     if (isOtpRequested && value.length !== 10) {
//       setIsOtpRequested(false);
//       setOtp('');
//     }
//   };

//   // Handle OTP completion
//   const handleOtpComplete = (completedOtp) => {
//     setOtp(completedOtp);
//     mobileValidation.handleChange('otp', completedOtp);
//   };

//   // Handle OTP request
//   const handleRequestOtp = async (e) => {
//     e.preventDefault();
//     if (mobileFormData.mobile && mobileFormData.mobile.length === 10) {
//       const mobileNo = mobileFormData.mobile;
//       console.log({ mobileNo: mobileNo });
//       setIsOtpRequested(true);
//       setCanEditMobile(false);
//       try {
//         const response = await requestOtp({ mobileNo: mobileNo });
//         console.log(response);
//         if (response.success) {
//           setSubmissionAlert({ type: 'success', message: 'OTP sent successfully and will be expired in 5 min' });
//           setResendCooldown(30); // Set 30 seconds cooldown for OTP resend
//         } else {
//           throw new Error(response.message || 'Otp request failed');
//         }
//       } catch (error) {
//         let errorMessage = 'Otp request failed! please try again';
//         if (error.status === 404) {
//           errorMessage = 'Mobile number not registered! check your mobile number or sign up.';
//         } else if (error.message) {
//           errorMessage = error.message;
//         }
//         setSubmissionAlert({ type: 'danger', message: errorMessage });
//         setCanEditMobile(true);
//       }
//     }
//   };

//   // Handle key press events for form navigation
//   const handleKeyDown = (e) => {
//     if (e.key === 'Enter') {
//       e.preventDefault();
//       const form = e.target.form;
//       const index = Array.prototype.indexOf.call(form, e.target);
//       form.elements[index + 1]?.focus();
//     }
//   };

//   // Render the login form
//   return (
//     <div className="auth-page-container">
//       <AuthHeader />
//     <Container fluid className="d-flex justify-content-center align-items-center min-vh-100 auth-container">
//       <CSSTransition in={true} appear={true} timeout={300} classNames="fade" nodeRef={nodeRef}>
//         <Card ref={nodeRef} className="p-4 shadow auth-card">
//           <Card.Body>
//             <h2 className="text-center mb-4 auth-title">Sign In to your Account</h2>
//             <p className="text-center text-muted mb-4">You can sign in to your account either using email or mobile number</p>
            
//             {/* Display alert messages */}
//             {submissionAlert && (
//               <Alert variant={submissionAlert.type} className="mb-3">
//                 {submissionAlert.message}
//               </Alert>
//             )}

//             {/* Login method tabs */}
//             <div className="login-tabs mb-4">
//               <Button 
//                 onClick={() => setActiveTab('email')}
//                 className={`tab-button ${activeTab === 'email' ? 'active' : ''}`}
//               >
//                 Email Login
//               </Button>
//               <Button 
//                 onClick={() => setActiveTab('mobile')}
//                 className={`tab-button ${activeTab === 'mobile' ? 'active' : ''}`}
//               >
//                 Mobile Login
//               </Button>
//             </div>

//             {/* Email login form */}
//             {activeTab === 'email' && (
//               <Form onSubmit={handleEmailLogin}>
//                 <Form.Group className="mb-3">
//                   <Form.Label>Email</Form.Label>
//                   <Form.Control
//                     ref={emailRef}
//                     type="email"
//                     name="email"
//                     value={emailFormData.email}
//                     onChange={handleEmailInputChange}
//                     onKeyDown={handleKeyDown}
//                     isInvalid={!!emailValidation.errors.email}
//                     placeholder="Enter your email"
//                   />
//                   <Form.Control.Feedback type="invalid">
//                     {emailValidation.errors.email}
//                   </Form.Control.Feedback>
//                 </Form.Group>
//                 <Form.Group className="mb-3">
//                   <Form.Label>Password</Form.Label>
//                   <Form.Control
//                     ref={passwordRef}
//                     type="password"
//                     name="password"
//                     value={emailFormData.password}
//                     onChange={handleEmailInputChange}
//                     onKeyDown={handleKeyDown}
//                     isInvalid={!!emailValidation.errors.password}
//                     placeholder="Enter your password"
//                   />
//                   <Form.Control.Feedback type="invalid">
//                     {emailValidation.errors.password}
//                   </Form.Control.Feedback>
//                 </Form.Group>
//                 <Button 
//                   variant="primary" 
//                   type="submit" 
//                   className="w-100 mb-3 auth-button"
//                   disabled={isLoading}
//                 >
//                   {isLoading ? 'Signing In...' : 'Sign In'}
//                 </Button>
//               </Form>
//             )}

//             {/* Mobile login form */}
//             {activeTab === 'mobile' && (
//               <Form onSubmit={handleMobileLogin}>
//                 <Form.Group className="mb-3">
//                   <Form.Label>Mobile Number</Form.Label>
//                   <Form.Control
//                     ref={mobileRef}
//                     type="tel"
//                     name="mobile"
//                     value={mobileFormData.mobile}
//                     onChange={handleMobileInputChange}
//                     onKeyDown={handleKeyDown}
//                     isInvalid={!!mobileValidation.errors.mobile}
//                     placeholder="Enter your mobile number"
//                     disabled={!canEditMobile}
//                   />
//                   <Form.Control.Feedback type="invalid">
//                     {mobileValidation.errors.mobile}
//                   </Form.Control.Feedback>
//                   {!canEditMobile && (
//                     <Button
//                       variant="link"
//                       onClick={() => setCanEditMobile(true)}
//                       className="mt-2 p-0"
//                     >
//                       Edit
//                     </Button>
//                   )}
//                 </Form.Group>
//                 <div className="text-end mb-3">
//                   <Button 
//                     variant="link" 
//                     onClick={handleRequestOtp}
//                     disabled={mobileFormData.mobile.length !== 10 || resendCooldown > 0}
//                     className="request-otp-link p-0"
//                   >
//                     {isOtpRequested
//                       ? resendCooldown > 0
//                         ? `Resend OTP in ${resendCooldown}s`
//                         : 'Resend OTP'
//                       : 'Request OTP'}
//                   </Button>
//                 </div>
//                 {isOtpRequested && (
//                   <Form.Group className="mb-3">
//                     <Form.Label>OTP</Form.Label>
//                     <OtpInput onComplete={handleOtpComplete} />
//                     {mobileValidation.errors.otp && (
//                       <Form.Text className="text-danger">
//                         {mobileValidation.errors.otp}
//                       </Form.Text>
//                     )}
//                   </Form.Group>
//                 )}
//                 <Button 
//                   variant="primary" 
//                   type="submit" 
//                   className="w-100 mb-3 auth-button"
//                 >
//                   Sign In
//                 </Button>
//               </Form>
//             )}

//             {/* Links for forgot password and new account creation */}
//             <div className="text-center">
//               <Link to="/forgot-password" className="text-decoration-none d-block mb-2 auth-link">
//                 Forgot Password?
//               </Link>
//               <Link to="/role-selection" className="text-decoration-none auth-link">
//                 Don't have an account? Create New Account
//               </Link>
//             </div>
//           </Card.Body>
//         </Card>
//       </CSSTransition>
  
//     </Container>

//     <AuthFooter />
//     </div>
//   );
// }
// // Import necessary dependencies and components
// import React, { useState, useRef, useEffect } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
// import { useAuth } from '../contexts/AuthContext';
// import { useFormValidation } from '../hooks/useFormValidation';
// import OtpInput from './OtpInput';
// import { CSSTransition } from 'react-transition-group';
// import { loginWithEmail, loginWithMobile, requestOtp } from '../utils/api';
// import './auth.css';
// import DashboardFooter from './dashboards/DashboardFooter';
// import DashboardHeader from './dashboards/DashboardHeader';
// import AuthFooter from './auth/AuthFooter';
// import AuthHeader from './auth/AuthHeader';

// export default function Login() {
//   // State variables for managing the login form
//   const [activeTab, setActiveTab] = useState('email'); // Tracks the active login method (email or mobile)
//   const [emailFormData, setEmailFormData] = useState({ email: '', password: '' }); // Stores email login form data
//   const [mobileFormData, setMobileFormData] = useState({ mobile: '' }); // Stores mobile login form data
//   // const [otpRequestStatus, setOtpRequestStatus] = useState(''); // Tracks the status of OTP request
//   const [isOtpRequested, setIsOtpRequested] = useState(false); // Indicates if OTP has been requested
//   const [submissionAlert, setSubmissionAlert] = useState(null); // Stores alert messages for form submission
//   const [otp, setOtp] = useState(''); // Stores the entered OTP
//   const [resendCooldown, setResendCooldown] = useState(0); // Cooldown timer for OTP resend
//   const [canEditMobile, setCanEditMobile] = useState(true); // Controls whether mobile number can be edited

//   // Custom hook for authentication
//   const { login, isLoading, setIsLoading } = useAuth();
//   // isLoading is used to disable the login button and show loading state during authentication

//   const navigate = useNavigate(); // Hook for programmatic navigation

//   // Refs for form elements
//   const emailRef = useRef(null);
//   const passwordRef = useRef(null);
//   const mobileRef = useRef(null);
//   const nodeRef = useRef(null); // Ref for CSSTransition

//   // Form validation for email login
//   const emailValidation = useFormValidation({
//     email: { 
//       required: 'Email is required',
//       pattern: {
//         value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
//         message: 'Invalid email format'
//       }
//     },
//     password: { 
//       required: 'Password is required',
//       minLength: {
//         value: 8,
//         message: 'Password must be at least 8 characters'
//       }
//     }
//   });

//   // Form validation for mobile login
//   const mobileValidation = useFormValidation({
//     mobile: { 
//       required: 'Mobile number is required',
//       pattern: {
//         value: /^[0-9]{10}$/,
//         message: 'Mobile number must be 10 digits'
//       }
//     },
//     otp: {
//       required: 'OTP is required',
//       pattern: {
//         value: /^[0-9]{4}$/,
//         message: 'OTP must be 4 digits'
//       }
//     }
//   });

//   // Effect to clear submission alert after 5 seconds
//   useEffect(() => {
//     if (submissionAlert) {
//       const timer = setTimeout(() => {
//         setSubmissionAlert(null);
//       }, 5000);
//       return () => clearTimeout(timer);
//     }
//   }, [submissionAlert]);

//   // Effect to manage resend cooldown timer
//   useEffect(() => {
//     let timer;
//     if (resendCooldown > 0) {
//       timer = setInterval(() => {
//         setResendCooldown((prev) => prev - 1);
//       }, 1000);
//     }
//     return () => clearInterval(timer);
//   }, [resendCooldown]);

//   // Handle email login submission
//   const handleEmailLogin = async (e) => {
//     e.preventDefault();
//     if (emailValidation.validate(emailFormData)) {
//       setIsLoading(true); // Set loading state to true during authentication
//       try {
//         const response = await loginWithEmail(emailFormData);
//         if (response.success) {
//           const userData = {
//             ...response,
//             email: emailFormData.email,
//             role: response.message.toLowerCase(),
        
//           }
//           // Store login timestamp (in milliseconds)
//           localStorage.setItem("loginTime", Date.now());
//           console.log(Date.now())
//           login(userData); // Update auth context with user data
//           navigate(`/dashboard/${userData.role}`); // Redirect to appropriate dashboard
//         } else {
//           throw new Error(response.message || 'Login failed');
//         }
//       } catch (error) {
//         // Handle different error scenarios
//         let errorMessage = 'Login failed. Please try again.';
//         if (error) {
//           if (error.status === 404) {
//             errorMessage = 'Email not registered. Please check your email or sign up.';
//           } else if (error.status === 401) {
//             errorMessage = 'Invalid password. Please try again.';
//           } 
//         } else if (error.message) {
//           errorMessage = error.message;
//         }
//         setSubmissionAlert({ type: 'danger', message: errorMessage });
//       }
//        finally {
//         setIsLoading(false); // Reset loading state after authentication attempt
//       }
//     }
//   };

//   // Handle mobile login submission
//   const handleMobileLogin = async (e) => {
//     e.preventDefault();
//     if (mobileValidation.validate({ mobile: mobileFormData.mobile, otp })){
//       const mobileNo = mobileFormData.mobile;
//       console.log({mobileNo:mobileNo,otp});
//       setIsLoading(true); // Set loading state to true during authentication
//       try {
//         const response = await loginWithMobile({mobileNo:mobileNo,otp});
//         console.log(response);
//         if (response.success) {
//           const userData = {
//             ...response,
//             email: response.email || mobileFormData.mobile, // Use mobile as fallback if email not provided
//             role: response.message.toLowerCase(),
//           }

//           // Store login timestamp (in milliseconds)
//           localStorage.setItem("loginTime", Date.now());
//           console.log(Date.now())
//           login(userData); // Update auth context with user data
//           navigate(`/dashboard/${userData.role}`); // Redirect to appropriate dashboard
//         } else {
//           throw new Error(response.message || 'Login failed');
//         }
//       } catch (error) {
//         // Handle different error scenarios
//         let errorMessage = 'Login failed. Please try again.';
//         if (error) {
//           if (error.status === 404) {
//             errorMessage = 'Mobile number not registered. Please check your mobile number or sign up.';
//           } else if (error.status === 401) {
//             errorMessage = 'Invalid or expired Otp. Please try again.';
//           } 
//         } else if (error.message) {
//           errorMessage = error.message;
//         }
//         setSubmissionAlert({ type: 'danger', message: errorMessage });
//       }
//        finally {
//         setIsLoading(false); // Reset loading state after authentication attempt
//       }
//     }
//   };

//   // Handle input changes for email login form
//   const handleEmailInputChange = (e) => {
//     const { name, value } = e.target;
//     setEmailFormData(prev => ({ ...prev, [name]: value }));
//     emailValidation.handleChange(name, value);
//   };

//   // Handle input changes for mobile login form
//   const handleMobileInputChange = (e) => {
//     const { name, value } = e.target;
//     if (name === 'mobile' && !/^\d*$/.test(value)) return; // Allow only numeric input for mobile
//     setMobileFormData(prev => ({ ...prev, [name]: value }));
//     mobileValidation.handleChange(name, value);
//     if (isOtpRequested && value.length !== 10) {
//       setIsOtpRequested(false);
//       setOtp('');
//     }
//   };

//   // Handle OTP completion
//   const handleOtpComplete = (completedOtp) => {
//     setOtp(completedOtp);
//     mobileValidation.handleChange('otp', completedOtp);
//   };

//   // Handle OTP request
//   const handleRequestOtp = async (e) => {
//     e.preventDefault();
//     if (mobileFormData.mobile && mobileFormData.mobile.length === 10) {
//       const mobileNo = mobileFormData.mobile;
//       console.log({ mobileNo: mobileNo });
//       setIsOtpRequested(true);
//       setCanEditMobile(false);
//       try {
//         const response = await requestOtp({ mobileNo: mobileNo });
//         console.log(response);
//         if (response.success) {
//           setSubmissionAlert({ type: 'success', message: 'OTP sent successfully and will be expired in 5 min' });
//           setResendCooldown(30); // Set 30 seconds cooldown for OTP resend
//         } else {
//           throw new Error(response.message || 'Otp request failed');
//         }
//       } catch (error) {
//         let errorMessage = 'Otp request failed! please try again';
//         if (error.status === 404) {
//           errorMessage = 'Mobile number not registered! check your mobile number or sign up.';
//         } else if (error.message) {
//           errorMessage = error.message;
//         }
//         setSubmissionAlert({ type: 'danger', message: errorMessage });
//         setCanEditMobile(true);
//       }
//     }
//   };

//   // Handle key press events for form navigation
//   const handleKeyDown = (e) => {
//     if (e.key === 'Enter') {
//       e.preventDefault();
//       const form = e.target.form;
//       const index = Array.prototype.indexOf.call(form, e.target);
//       form.elements[index + 1]?.focus();
//     }
//   };

//   // Render the login form
//   return (
//     <div className="auth-page-container">
//       <AuthHeader />
//     <Container fluid className="d-flex justify-content-center align-items-center min-vh-100 auth-container">
//       <CSSTransition in={true} appear={true} timeout={300} classNames="fade" nodeRef={nodeRef}>
//         <Card ref={nodeRef} className="p-4 shadow auth-card">
//           <Card.Body>
//             <h2 className="text-center mb-4 auth-title">Sign In to your Account</h2>
//             <p className="text-center text-muted mb-4">You can sign in to your account either using email or mobile number</p>
            
//             {/* Display alert messages */}
//             {submissionAlert && (
//               <Alert variant={submissionAlert.type} className="mb-3">
//                 {submissionAlert.message}
//               </Alert>
//             )}

//             {/* Login method tabs */}
//             <div className="login-tabs mb-4">
//               <Button 
//                 onClick={() => setActiveTab('email')}
//                 className={`tab-button ${activeTab === 'email' ? 'active' : ''}`}
//               >
//                 Email Login
//               </Button>
//               <Button 
//                 onClick={() => setActiveTab('mobile')}
//                 className={`tab-button ${activeTab === 'mobile' ? 'active' : ''}`}
//               >
//                 Mobile Login
//               </Button>
//             </div>

//             {/* Email login form */}
//             {activeTab === 'email' && (
//               <Form onSubmit={handleEmailLogin}>
//                 <Form.Group className="mb-3">
//                   <Form.Label>Email</Form.Label>
//                   <Form.Control
//                     ref={emailRef}
//                     type="email"
//                     name="email"
//                     value={emailFormData.email}
//                     onChange={handleEmailInputChange}
//                     onKeyDown={handleKeyDown}
//                     isInvalid={!!emailValidation.errors.email}
//                     placeholder="Enter your email"
//                   />
//                   <Form.Control.Feedback type="invalid">
//                     {emailValidation.errors.email}
//                   </Form.Control.Feedback>
//                 </Form.Group>
//                 <Form.Group className="mb-3">
//                   <Form.Label>Password</Form.Label>
//                   <Form.Control
//                     ref={passwordRef}
//                     type="password"
//                     name="password"
//                     value={emailFormData.password}
//                     onChange={handleEmailInputChange}
//                     onKeyDown={handleKeyDown}
//                     isInvalid={!!emailValidation.errors.password}
//                     placeholder="Enter your password"
//                   />
//                   <Form.Control.Feedback type="invalid">
//                     {emailValidation.errors.password}
//                   </Form.Control.Feedback>
//                 </Form.Group>
//                 <Button 
//                   variant="primary" 
//                   type="submit" 
//                   className="w-100 mb-3 auth-button"
//                   disabled={isLoading}
//                 >
//                   {isLoading ? 'Signing In...' : 'Sign In'}
//                 </Button>
//               </Form>
//             )}

//             {/* Mobile login form */}
//             {activeTab === 'mobile' && (
//               <Form onSubmit={handleMobileLogin}>
//                 <Form.Group className="mb-3">
//                   <Form.Label>Mobile Number</Form.Label>
//                   <Form.Control
//                     ref={mobileRef}
//                     type="tel"
//                     name="mobile"
//                     value={mobileFormData.mobile}
//                     onChange={handleMobileInputChange}
//                     onKeyDown={handleKeyDown}
//                     isInvalid={!!mobileValidation.errors.mobile}
//                     placeholder="Enter your mobile number"
//                     disabled={!canEditMobile}
//                   />
//                   <Form.Control.Feedback type="invalid">
//                     {mobileValidation.errors.mobile}
//                   </Form.Control.Feedback>
//                   {!canEditMobile && (
//                     <Button
//                       variant="link"
//                       onClick={() => setCanEditMobile(true)}
//                       className="mt-2 p-0"
//                     >
//                       Edit
//                     </Button>
//                   )}
//                 </Form.Group>
//                 <div className="text-end mb-3">
//                   <Button 
//                     variant="link" 
//                     onClick={handleRequestOtp}
//                     disabled={mobileFormData.mobile.length !== 10 || resendCooldown > 0}
//                     className="request-otp-link p-0"
//                   >
//                     {isOtpRequested
//                       ? resendCooldown > 0
//                         ? `Resend OTP in ${resendCooldown}s`
//                         : 'Resend OTP'
//                       : 'Request OTP'}
//                   </Button>
//                 </div>
//                 {isOtpRequested && (
//                   <Form.Group className="mb-3">
//                     <Form.Label>OTP</Form.Label>
//                     <OtpInput onComplete={handleOtpComplete} />
//                     {mobileValidation.errors.otp && (
//                       <Form.Text className="text-danger">
//                         {mobileValidation.errors.otp}
//                       </Form.Text>
//                     )}
//                   </Form.Group>
//                 )}
//                 <Button 
//                   variant="primary" 
//                   type="submit" 
//                   className="w-100 mb-3 auth-button"
//                 >
//                   Sign In
//                 </Button>
//               </Form>
//             )}

//             {/* Links for forgot password and new account creation */}
//             <div className="text-center">
//               <Link to="/forgot-password" className="text-decoration-none d-block mb-2 auth-link">
//                 Forgot Password?
//               </Link>
//               <Link to="/role-selection" className="text-decoration-none auth-link">
//                 Don't have an account? Create New Account
//               </Link>
//             </div>
//           </Card.Body>
//         </Card>
//       </CSSTransition>
  
//     </Container>

//     <AuthFooter />
//     </div>
//   );
// }
"use client"

// Import necessary dependencies and components
import { useState, useRef, useEffect } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Form, Button, Alert } from "react-bootstrap"
import { useAuth } from "../../contexts/AuthContext"
import { useFormValidation } from "../../hooks/useFormValidation"
import OtpInput from "./OtpInput"
import { CSSTransition } from "react-transition-group"
import { loginWithEmail, loginWithMobile, requestOtp } from "../../utils/api"
import "./auth.css"
import AuthHeader from "./AuthHeader"
import AuthFooter from "./AuthFooter"

export default function Login() {
  // State variables for managing the login form
  const [activeTab, setActiveTab] = useState("email") // Tracks the active login method (email or mobile)
  const [emailFormData, setEmailFormData] = useState({ email: "", password: "" }) // Stores email login form data
  const [mobileFormData, setMobileFormData] = useState({ mobile: "" }) // Stores mobile login form data
  const [isOtpRequested, setIsOtpRequested] = useState(false) // Indicates if OTP has been requested
  const [submissionAlert, setSubmissionAlert] = useState(null) // Stores alert messages for form submission
  const [otp, setOtp] = useState("") // Stores the entered OTP
  const [resendCooldown, setResendCooldown] = useState(0) // Cooldown timer for OTP resend
  const [canEditMobile, setCanEditMobile] = useState(true) // Controls whether mobile number can be edited

  // Custom hook for authentication
  const { login, isLoading, setIsLoading } = useAuth()
  // isLoading is used to disable the login button and show loading state during authentication

  const navigate = useNavigate() // Hook for programmatic navigation

  // Refs for form elements
  const emailRef = useRef(null)
  const passwordRef = useRef(null)
  const mobileRef = useRef(null)
  const nodeRef = useRef(null) // Ref for CSSTransition

  // Form validation for email login
  const emailValidation = useFormValidation({
    email: {
      required: "Email is required",
      pattern: {
        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        message: "Invalid email format",
      },
    },
    password: {
      required: "Password is required",
      minLength: {
        value: 8,
        message: "Password must be at least 8 characters",
      },
    },
  })

  // Form validation for mobile login
  const mobileValidation = useFormValidation({
    mobile: {
      required: "Mobile number is required",
      pattern: {
        value: /^[0-9]{10}$/,
        message: "Mobile number must be 10 digits",
      },
    },
    otp: {
      required: "OTP is required",
      pattern: {
        value: /^[0-9]{4}$/,
        message: "OTP must be 4 digits",
      },
    },
  })

  // Effect to clear submission alert after 5 seconds
  useEffect(() => {
    if (submissionAlert) {
      const timer = setTimeout(() => {
        setSubmissionAlert(null)
      }, 5000)
      return () => clearTimeout(timer)
    }
  }, [submissionAlert])

  // Effect to manage resend cooldown timer
  useEffect(() => {
    let timer
    if (resendCooldown > 0) {
      timer = setInterval(() => {
        setResendCooldown((prev) => prev - 1)
      }, 1000)
    }
    return () => clearInterval(timer)
  }, [resendCooldown])

  // Handle email login submission
  const handleEmailLogin = async (e) => {
    e.preventDefault()
    if (emailValidation.validate(emailFormData)) {
      setIsLoading(true) // Set loading state to true during authentication
      try {
        const response = await loginWithEmail(emailFormData)
        if (response.success) {
          const userData = {
            ...response,
            email: emailFormData.email,
            role: response.message.toLowerCase(),
          }
          // Store login timestamp (in milliseconds)
          localStorage.setItem("loginTime", Date.now())
          login(userData) // Update auth context with user data
          localStorage.setItem("user_role",userData.role)
          console.log(localStorage.getItem("user_role"))
          navigate(`/dashboard/${userData.role}`) // Redirect to appropriate dashboard
        } else {
          throw new Error(response.message || "Login failed")
        }
      } catch (error) {
        // Handle different error scenarios
        let errorMessage = "Login failed. Please try again."
        if (error) {
          if (error.status === 404) {
            errorMessage = "Email not registered. Please check your email or sign up."
          } else if (error.status === 401) {
            errorMessage = "Invalid password. Please try again."
          }
        } else if (error.message) {
          errorMessage = error.message
        }
        setSubmissionAlert({ type: "danger", message: errorMessage })
      } finally {
        setIsLoading(false) // Reset loading state after authentication attempt
      }
    }
  }

  // Handle mobile login submission
  const handleMobileLogin = async (e) => {
    e.preventDefault()
    if (mobileValidation.validate({ mobile: mobileFormData.mobile, otp })) {
      const mobileNo = mobileFormData.mobile
      setIsLoading(true) // Set loading state to true during authentication
      try {
        const response = await loginWithMobile({ mobileNo: mobileNo, otp })
        console.log(response)
        if (response.success) {
          const userData = {
            ...response,
            email: response.email || mobileFormData.mobile, // Use mobile as fallback if email not provided
            role: response.message.toLowerCase(),
          }
          localStorage.setItem("user_role",userData.role)
          console.log(localStorage.getItem("user_role"))
          // Store login timestamp (in milliseconds)
          localStorage.setItem("loginTime", Date.now())
          login(userData) // Update auth context with user data
          navigate(`/dashboard/${userData.role}`) // Redirect to appropriate dashboard
        } else {
          throw new Error(response.message || "Login failed")
        }
      } catch (error) {
        // Handle different error scenarios
        let errorMessage = "Login failed. Please try again."
        if (error) {
          if (error.status === 404) {
            errorMessage = "Mobile number not registered. Please check your mobile number or sign up."
          } else if (error.status === 401) {
            errorMessage = "Invalid or expired OTP. Please try again."
          }
        } else if (error.message) {
          errorMessage = error.message
        }
        setSubmissionAlert({ type: "danger", message: errorMessage })
      } finally {
        setIsLoading(false) // Reset loading state after authentication attempt
      }
    }
  }

  // Handle input changes for email login form
  const handleEmailInputChange = (e) => {
    const { name, value } = e.target
    setEmailFormData((prev) => ({ ...prev, [name]: value }))
    emailValidation.handleChange(name, value)
  }

  // Handle input changes for mobile login form
  const handleMobileInputChange = (e) => {
    const { name, value } = e.target
    if (name === "mobile" && !/^\d*$/.test(value)) return // Allow only numeric input for mobile
    setMobileFormData((prev) => ({ ...prev, [name]: value }))
    mobileValidation.handleChange(name, value)
    if (isOtpRequested && value.length !== 10) {
      setIsOtpRequested(false)
      setOtp("")
    }
  }

  // Handle OTP completion
  const handleOtpComplete = (completedOtp) => {
    setOtp(completedOtp)
    mobileValidation.handleChange("otp", completedOtp)
  }

  // Handle OTP request
  const handleRequestOtp = async (e) => {
    e.preventDefault()
    if (mobileFormData.mobile && mobileFormData.mobile.length === 10) {
      const mobileNo = mobileFormData.mobile
      setIsOtpRequested(true)
      setCanEditMobile(false)
      try {
        const response = await requestOtp({ mobileNo: mobileNo })
        console.log(response)
        if (response.success) {
          setSubmissionAlert({ type: "success", message: "OTP sent successfully and will be expired in 5 min" })
          setResendCooldown(30) // Set 30 seconds cooldown for OTP resend
        } else {
          throw new Error(response.message || "OTP request failed")
        }
      } catch (error) {
        let errorMessage = "OTP request failed! Please try again"
        if (error.status === 404) {
          errorMessage = "Mobile number not registered! Check your mobile number or sign up."
        } else if (error.message) {
          errorMessage = error.message
        }
        setSubmissionAlert({ type: "danger", message: errorMessage })
        setCanEditMobile(true)
      }
    }
  }

  // Handle key press events for form navigation
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault()
      const form = e.target.form
      const index = Array.prototype.indexOf.call(form, e.target)
      form.elements[index + 1]?.focus()
    }
  }

  // Render the login form
  return (
    <div className="auth-page-container">
      <AuthHeader />

      <div className="auth-content">
        <CSSTransition in={true} appear={true} timeout={300} classNames="fade" nodeRef={nodeRef}>
          <div ref={nodeRef} className="auth-form-container">
            <div className="auth-form-row">
              <div className="auth-form-image">
             
                <div className="auth-form-image-text">
                  <h3>Welcome to Dental Diagnosis System</h3>
                  <p>Access your account to manage dental diagnostics and reports</p>
                </div>
                <img src="/images/img-2.jpg" alt="Dental care" />
              </div>

              <div className="auth-form-content">
                <h2 className="auth-title">Sign In</h2>
                <p className="auth-subtitle">Access your account using email or mobile number</p>

                {/* Display alert messages */}
                {submissionAlert && (
                  <Alert variant={submissionAlert.type} className="mb-3">
                    {submissionAlert.message}
                  </Alert>
                )}

                {/* Login method tabs */}
                <div className="login-tabs mb-4">
                  <Button
                    onClick={() => setActiveTab("email")}
                    className={`tab-button ${activeTab === "email" ? "active" : ""}`}
                  >
                    Email Login
                  </Button>
                  <Button
                    onClick={() => setActiveTab("mobile")}
                    className={`tab-button ${activeTab === "mobile" ? "active" : ""}`}
                  >
                    Mobile Login
                  </Button>
                </div>

                {/* Email login form */}
                {activeTab === "email" && (
                  <Form onSubmit={handleEmailLogin}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        ref={emailRef}
                        type="email"
                        name="email"
                        value={emailFormData.email}
                        onChange={handleEmailInputChange}
                        onKeyDown={handleKeyDown}
                        isInvalid={!!emailValidation.errors.email}
                        placeholder="Enter your email"
                      />
                      <Form.Control.Feedback type="invalid">{emailValidation.errors.email}</Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Password</Form.Label>
                      <Form.Control
                        ref={passwordRef}
                        type="password"
                        name="password"
                        value={emailFormData.password}
                        onChange={handleEmailInputChange}
                        onKeyDown={handleKeyDown}
                        isInvalid={!!emailValidation.errors.password}
                        placeholder="Enter your password"
                      />
                      <Form.Control.Feedback type="invalid">{emailValidation.errors.password}</Form.Control.Feedback>
                    </Form.Group>
                    <Button variant="primary" type="submit" className="w-100 mb-3 auth-button" disabled={isLoading}>
                      {isLoading ? "Signing In..." : "Sign In"}
                    </Button>
                  </Form>
                )}

                {/* Mobile login form */}
                {activeTab === "mobile" && (
                  <Form onSubmit={handleMobileLogin}>
                    <Form.Group className="mb-3">
                      <Form.Label>Mobile Number</Form.Label>
                      <Form.Control
                        ref={mobileRef}
                        type="tel"
                        name="mobile"
                        value={mobileFormData.mobile}
                        onChange={handleMobileInputChange}
                        onKeyDown={handleKeyDown}
                        isInvalid={!!mobileValidation.errors.mobile}
                        placeholder="Enter your mobile number"
                        disabled={!canEditMobile}
                      />
                      <Form.Control.Feedback type="invalid">{mobileValidation.errors.mobile}</Form.Control.Feedback>
                      {!canEditMobile && (
                        <Button variant="link" onClick={() => setCanEditMobile(true)} className="mt-2 p-0">
                          Edit
                        </Button>
                      )}
                    </Form.Group>
                    <div className="text-end mb-3">
                      <Button
                        variant="link"
                        onClick={handleRequestOtp}
                        disabled={mobileFormData.mobile.length !== 10 || resendCooldown > 0}
                        className="request-otp-link p-0"
                      >
                        {isOtpRequested
                          ? resendCooldown > 0
                            ? `Resend OTP in ${resendCooldown}s`
                            : "Resend OTP"
                          : "Request OTP"}
                      </Button>
                    </div>
                    {isOtpRequested && (
                      <Form.Group className="mb-3">
                        <Form.Label>OTP</Form.Label>
                        <OtpInput onComplete={handleOtpComplete} />
                        {mobileValidation.errors.otp && (
                          <Form.Text className="text-danger">{mobileValidation.errors.otp}</Form.Text>
                        )}
                      </Form.Group>
                    )}
                    <Button variant="primary" type="submit" className="w-100 mb-3 auth-button">
                      Sign In
                    </Button>
                  </Form>
                )}

                {/* Links for forgot password and new account creation */}
                <div className="text-center mt-4">
                  <Link to="/forgot-password" className="auth-link d-block mb-2">
                    Forgot Password?
                  </Link>
                  <Link to="/role-selection" className="auth-link">
                    Don't have an account? Create New Account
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
