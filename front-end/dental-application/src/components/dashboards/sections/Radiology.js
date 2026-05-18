"use client"

import { useState, useRef } from "react"
import { Card, Form, Button, Alert, Row, Col } from "react-bootstrap"
import { useFormValidation } from "../../../hooks/useFormValidation"
import { uploadPatientData } from "../../../utils/api"

/**
 * Radiology Component
 *
 * This component provides a form interface for uploading patient data in the radiology service.
 * It includes comprehensive form validation, file upload handling, and API integration.
 */
export default function Radiology() {
  // Ref for handling file input reset
  const fileInputRef = useRef(null)
  const imageFileRef = useRef(null)

  // Main form state containing all field values
  const [formData, setFormData] = useState({
    centerName: "",
    patientName: "",
    gender: "",
    email: "",
    mobileNo: "",
    pincode: "",
    age: "",
    address: "",
    prescriptionFile: null,
    imageFile: null,
  })

  // Alert state management for showing success/error messages
  const [showAlert, setShowAlert] = useState(false)
  const [alertVariant, setAlertVariant] = useState("success")
  const [alertMessage, setAlertMessage] = useState("")

  // Form validation configuration using custom hook
  const { errors, validate, handleChange, setErrors } = useFormValidation({
    // Center Name validation
    centerName: { required: "Center Name is required" },

    // Patient Name validation
    patientName: { required: "Patient Name is required" },

    // Gender validation
    gender: { required: "Gender is required" },

    // Email validation with pattern matching
    email: {
      required: "Email is required",
      pattern: {
        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
        message: "Invalid email address",
      },
    },

    // Mobile number validation with pattern matching
    mobileNo: {
      required: "Mobile number is required",
      pattern: {
        value: /^[0-9]{10}$/,
        message: "Mobile number must be 10 digits",
      },
    },

    // Pincode validation with pattern matching
    pincode: {
      required: "Pincode is required",
      pattern: {
        value: /^[0-9]{6}$/,
        message: "Pincode must be 6 digits",
      },
    },

    // Age validation with pattern matching
    age: {
      required: "Age is required",
      pattern: {
        value: /^[0-9]{1,3}$/,
        message: "Age must be a number between 0 and 999",
      },
    },

    // Address validation
    address: { required: "Address is required" },

    // Prescription file validation
    prescriptionFile: { required: "Prescription file is required" },

    // Image file validation
    imageFile: { required: "Patient image is required" },
  })

  /**
   * Handles input changes for all form fields
   * Special handling for file input vs other inputs
   * @param {Event} e - The input change event
   */
  const handleInputChange = (e) => {
    const { name, value, type, files } = e.target
    if (type === "file") {
      if (name === "imageFile" && files[0]) {
        // Validate image file type
        const file = files[0]
        const validImageTypes = ["image/jpeg", "image/jpg", "image/png"]
        if (!validImageTypes.includes(file.type)) {
          setErrors({ ...errors, imageFile: "Only JPG, JPEG, and PNG files are allowed" })
          return
        } else {
          // Clear any previous errors for imageFile
          const newErrors = { ...errors }
          delete newErrors.imageFile
          setErrors(newErrors)
        }
      }
      setFormData({ ...formData, [name]: files[0] })
      handleChange(name, files[0])
    } else {
      setFormData({ ...formData, [name]: value })
      handleChange(name, value)
    }
  }

  /**
   * Handles Enter key press for form navigation
   * Moves focus to the next form field
   * @param {KeyboardEvent} e - The keyboard event
   */
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault()
      const form = e.target.form
      const index = Array.prototype.indexOf.call(form, e.target)
      form.elements[index + 1]?.focus()
    }
  }

  /**
   * Handles form submission
   * Validates form data and sends it to the server
   * @param {Event} e - The form submission event
   */
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (validate(formData)) {
      // Validate file presence and type
      if (!formData.prescriptionFile) {
        setErrors({ ...errors, prescriptionFile: "Prescription file is required" })
        return
      }
      if (formData.prescriptionFile.type !== "text/plain") {
        setShowAlert(true)
        setAlertVariant("danger")
        setAlertMessage("File type should be .txt")
        setTimeout(() => setShowAlert(false), 5000)
        return
      }

      // Validate image file presence and type
      if (!formData.imageFile) {
        setErrors({ ...errors, imageFile: "Patient image is required" })
        return
      }

      const validImageTypes = ["image/jpeg", "image/jpg", "image/png"]
      if (!validImageTypes.includes(formData.imageFile.type)) {
        setErrors({ ...errors, imageFile: "Only JPG, JPEG, and PNG files are allowed" })
        return
      }

      // Prepare FormData for API submission
      const formDataToSend = new FormData()
      Object.keys(formData).forEach((key) => {
        if (formData[key] !== null) {
          if (key === "prescriptionFile" || key === "imageFile") {
            formDataToSend.append(key, formData[key], formData[key].name)
          } else {
            formDataToSend.append(key, formData[key])
          }
        }
      })

      // Submit data to API
      try {
        const response = await uploadPatientData(formDataToSend)
        setShowAlert(true)
        setAlertVariant("success")
        setAlertMessage("Patient data uploaded successfully!")
        console.log("API Response:", response)
      } catch (error) {
        setShowAlert(true)
        setAlertVariant("danger")

        setAlertMessage(error.error || error.message || "An error occurred while uploading patient data")
        console.error("API Error:", error)
      }

      // Auto-hide alert after 5 seconds
      setTimeout(() => setShowAlert(false), 5000)
    }
  }

  /**
   * Resets the form to its initial state
   * Clears all form fields, errors, and the file input
   */
  const resetForm = () => {
    setFormData({
      centerName: "",
      patientName: "",
      gender: "",
      email: "",
      mobileNo: "",
      pincode: "",
      age: "",
      address: "",
      prescriptionFile: null,
      imageFile: null,
    })
    setErrors({})
    // Reset file input using ref
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
    if (imageFileRef.current) {
      imageFileRef.current.value = ""
    }
  }

  // Component render
  return (
    <Card>
      <Card.Body>
        <Card.Title>Radiology Services - Patient Data Upload</Card.Title>
        {/* Alert for success/error messages */}
        {showAlert && (
          <Alert variant={alertVariant} onClose={() => setShowAlert(false)} dismissible>
            <Alert.Heading>{alertMessage}</Alert.Heading>
          </Alert>
        )}

        {/* Main form */}
        <Form onSubmit={handleSubmit}>
          {/* Center Name field */}
          <Row>
            <Col md={12}>
              <Form.Group className="mb-3">
                <Form.Label>Center Name</Form.Label>
                <Form.Control
                  type="text"
                  name="centerName"
                  value={formData.centerName}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  isInvalid={!!errors.centerName}
                />
                <Form.Control.Feedback type="invalid">{errors.centerName}</Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          {/* Patient Name and Gender fields */}
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Patient Name</Form.Label>
                <Form.Control
                  type="text"
                  name="patientName"
                  value={formData.patientName}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  isInvalid={!!errors.patientName}
                />
                <Form.Control.Feedback type="invalid">{errors.patientName}</Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Gender</Form.Label>
                <Form.Select
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  isInvalid={!!errors.gender}
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">{errors.gender}</Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          {/* Email and Mobile Number fields */}
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  isInvalid={!!errors.email}
                />
                <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Mobile No</Form.Label>
                <Form.Control
                  type="tel"
                  name="mobileNo"
                  value={formData.mobileNo}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  isInvalid={!!errors.mobileNo}
                />
                <Form.Control.Feedback type="invalid">{errors.mobileNo}</Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          {/* Pincode and Age fields */}
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Pincode</Form.Label>
                <Form.Control
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  isInvalid={!!errors.pincode}
                />
                <Form.Control.Feedback type="invalid">{errors.pincode}</Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Age</Form.Label>
                <Form.Control
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  isInvalid={!!errors.age}
                />
                <Form.Control.Feedback type="invalid">{errors.age}</Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          {/* Address field */}
          <Row>
            <Col md={12}>
              <Form.Group className="mb-3">
                <Form.Label>Address</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  isInvalid={!!errors.address}
                />
                <Form.Control.Feedback type="invalid">{errors.address}</Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          {/* Prescription file and Image file upload fields */}
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Prescription (txt file)</Form.Label>
                <Form.Control
                  ref={fileInputRef}
                  type="file"
                  name="prescriptionFile"
                  accept=".txt"
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  isInvalid={!!errors.prescriptionFile}
                />
                <Form.Control.Feedback type="invalid">{errors.prescriptionFile}</Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Patient Image (JPG, JPEG, PNG only)</Form.Label>
                <Form.Control
                  ref={imageFileRef}
                  type="file"
                  name="imageFile"
                  accept=".jpg,.jpeg,.png"
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  isInvalid={!!errors.imageFile}
                />
                <Form.Control.Feedback type="invalid">{errors.imageFile}</Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          {/* Form action buttons */}
          <div className="d-flex gap-2">
            <Button variant="primary" type="submit">
              Submit
            </Button>
            <Button variant="secondary" type="button" onClick={resetForm}>
              Cancel
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  )
}



// import { useState, useRef } from "react"
// import { Card, Form, Button, Alert, Row, Col } from "react-bootstrap"
// import { useFormValidation } from "../../../hooks/useFormValidation"
// import { uploadPatientData } from "../../../utils/api"

// /**
//  * Radiology Component
//  *
//  * This component provides a form interface for uploading patient data in the radiology service.
//  * It includes comprehensive form validation, file upload handling, and API integration.
//  */
// export default function Radiology() {
//   // Ref for handling file input reset
//   const fileInputRef = useRef(null)

//   // Main form state containing all field values
//   const [formData, setFormData] = useState({
//     centerName: "",
//     patientName: "",
//     gender: "",
//     email: "",
//     mobileNo: "",
//     pincode: "",
//     age: "",
//     address: "",
//     prescriptionFile: null,
//   })

//   // Alert state management for showing success/error messages
//   const [showAlert, setShowAlert] = useState(false)
//   const [alertVariant, setAlertVariant] = useState("success")
//   const [alertMessage, setAlertMessage] = useState("")

//   // Form validation configuration using custom hook
//   const { errors, validate, handleChange, setErrors } = useFormValidation({
//     // Center Name validation
//     centerName: { required: "Center Name is required" },

//     // Patient Name validation
//     patientName: { required: "Patient Name is required" },

//     // Gender validation
//     gender: { required: "Gender is required" },

//     // Email validation with pattern matching
//     email: {
//       required: "Email is required",
//       pattern: {
//         value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
//         message: "Invalid email address",
//       },
//     },

//     // Mobile number validation with pattern matching
//     mobileNo: {
//       required: "Mobile number is required",
//       pattern: {
//         value: /^[0-9]{10}$/,
//         message: "Mobile number must be 10 digits",
//       },
//     },

//     // Pincode validation with pattern matching
//     pincode: {
//       required: "Pincode is required",
//       pattern: {
//         value: /^[0-9]{6}$/,
//         message: "Pincode must be 6 digits",
//       },
//     },

//     // Age validation with pattern matching
//     age: {
//       required: "Age is required",
//       pattern: {
//         value: /^[0-9]{1,3}$/,
//         message: "Age must be a number between 0 and 999",
//       },
//     },

//     // Address validation
//     address: { required: "Address is required" },

//     // Prescription file validation
//     prescriptionFile: { required: "Prescription file is required" },
//   })

//   /**
//    * Handles input changes for all form fields
//    * Special handling for file input vs other inputs
//    * @param {Event} e - The input change event
//    */
//   const handleInputChange = (e) => {
//     const { name, value, type, files } = e.target
//     if (type === "file") {
//       setFormData({ ...formData, [name]: files[0] })
//       handleChange(name, files[0])
//     } else {
//       setFormData({ ...formData, [name]: value })
//       handleChange(name, value)
//     }
//   }

//   /**
//    * Handles Enter key press for form navigation
//    * Moves focus to the next form field
//    * @param {KeyboardEvent} e - The keyboard event
//    */
//   const handleKeyDown = (e) => {
//     if (e.key === "Enter") {
//       e.preventDefault()
//       const form = e.target.form
//       const index = Array.prototype.indexOf.call(form, e.target)
//       form.elements[index + 1]?.focus()
//     }
//   }

//   /**
//    * Handles form submission
//    * Validates form data and sends it to the server
//    * @param {Event} e - The form submission event
//    */
//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     if (validate(formData)) {
//       // Validate file presence and type
//       if (!formData.prescriptionFile) {
//         setErrors({ ...errors, prescriptionFile: "Prescription file is required" })
//         return
//       }
//       if (formData.prescriptionFile.type !== "text/plain") {
//         setShowAlert(true)
//         setAlertVariant("danger")
//         setAlertMessage("File type should be .txt")
//         setTimeout(() => setShowAlert(false), 5000)
//         return
//       }

//       // Prepare FormData for API submission
//       const formDataToSend = new FormData()
//       Object.keys(formData).forEach((key) => {
//         if (key === "prescriptionFile") {
//           formDataToSend.append(key, formData[key], formData[key].name)
//         } else {
//           formDataToSend.append(key, formData[key])
//         }
//       })

//       // Submit data to API
//       try {
//         const response = await uploadPatientData(formDataToSend)
//         setShowAlert(true)
//         setAlertVariant("success")
//         setAlertMessage("Patient data uploaded successfully!")
//         console.log("API Response:", response)
//       } catch (error) {
//         setShowAlert(true)
//         setAlertVariant("danger")
        
//         setAlertMessage(error.error || error.message || "An error occurred while uploading patient data")
//         console.error("API Error:", error)
//       }

//       // Auto-hide alert after 5 seconds
//       setTimeout(() => setShowAlert(false), 5000)
//     }
//   }

//   /**
//    * Resets the form to its initial state
//    * Clears all form fields, errors, and the file input
//    */
//   const resetForm = () => {
//     setFormData({
//       centerName: "",
//       patientName: "",
//       gender: "",
//       email: "",
//       mobileNo: "",
//       pincode: "",
//       age: "",
//       address: "",
//       prescriptionFile: null,
//     })
//     setErrors({})
//     // Reset file input using ref
//     if (fileInputRef.current) {
//       fileInputRef.current.value = ""
//     }
//   }

//   // Component render
//   return (
//     <Card>
//       <Card.Body>
//         <Card.Title>Radiology Services - Patient Data Upload</Card.Title>
//         {/* Alert for success/error messages */}
//         {showAlert && (
//           <Alert variant={alertVariant} onClose={() => setShowAlert(false)} dismissible>
//             <Alert.Heading>{alertMessage}</Alert.Heading>
//           </Alert>
//         )}

//         {/* Main form */}
//         <Form onSubmit={handleSubmit}>
//           {/* Center Name field */}
//           <Row>
//             <Col md={12}>
//               <Form.Group className="mb-3">
//                 <Form.Label>Center Name</Form.Label>
//                 <Form.Control
//                   type="text"
//                   name="centerName"
//                   value={formData.centerName}
//                   onChange={handleInputChange}
//                   onKeyDown={handleKeyDown}
//                   isInvalid={!!errors.centerName}
//                 />
//                 <Form.Control.Feedback type="invalid">{errors.centerName}</Form.Control.Feedback>
//               </Form.Group>
//             </Col>
//           </Row>

//           {/* Patient Name and Gender fields */}
//           <Row>
//             <Col md={6}>
//               <Form.Group className="mb-3">
//                 <Form.Label>Patient Name</Form.Label>
//                 <Form.Control
//                   type="text"
//                   name="patientName"
//                   value={formData.patientName}
//                   onChange={handleInputChange}
//                   onKeyDown={handleKeyDown}
//                   isInvalid={!!errors.patientName}
//                 />
//                 <Form.Control.Feedback type="invalid">{errors.patientName}</Form.Control.Feedback>
//               </Form.Group>
//             </Col>
//             <Col md={6}>
//               <Form.Group className="mb-3">
//                 <Form.Label>Gender</Form.Label>
//                 <Form.Select
//                   name="gender"
//                   value={formData.gender}
//                   onChange={handleInputChange}
//                   onKeyDown={handleKeyDown}
//                   isInvalid={!!errors.gender}
//                 >
//                   <option value="">Select Gender</option>
//                   <option value="male">Male</option>
//                   <option value="female">Female</option>
//                   <option value="other">Other</option>
//                 </Form.Select>
//                 <Form.Control.Feedback type="invalid">{errors.gender}</Form.Control.Feedback>
//               </Form.Group>
//             </Col>
//           </Row>

//           {/* Email and Mobile Number fields */}
//           <Row>
//             <Col md={6}>
//               <Form.Group className="mb-3">
//                 <Form.Label>Email</Form.Label>
//                 <Form.Control
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleInputChange}
//                   onKeyDown={handleKeyDown}
//                   isInvalid={!!errors.email}
//                 />
//                 <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
//               </Form.Group>
//             </Col>
//             <Col md={6}>
//               <Form.Group className="mb-3">
//                 <Form.Label>Mobile No</Form.Label>
//                 <Form.Control
//                   type="tel"
//                   name="mobileNo"
//                   value={formData.mobileNo}
//                   onChange={handleInputChange}
//                   onKeyDown={handleKeyDown}
//                   isInvalid={!!errors.mobileNo}
//                 />
//                 <Form.Control.Feedback type="invalid">{errors.mobileNo}</Form.Control.Feedback>
//               </Form.Group>
//             </Col>
//           </Row>

//           {/* Pincode and Age fields */}
//           <Row>
//             <Col md={6}>
//               <Form.Group className="mb-3">
//                 <Form.Label>Pincode</Form.Label>
//                 <Form.Control
//                   type="text"
//                   name="pincode"
//                   value={formData.pincode}
//                   onChange={handleInputChange}
//                   onKeyDown={handleKeyDown}
//                   isInvalid={!!errors.pincode}
//                 />
//                 <Form.Control.Feedback type="invalid">{errors.pincode}</Form.Control.Feedback>
//               </Form.Group>
//             </Col>
//             <Col md={6}>
//               <Form.Group className="mb-3">
//                 <Form.Label>Age</Form.Label>
//                 <Form.Control
//                   type="number"
//                   name="age"
//                   value={formData.age}
//                   onChange={handleInputChange}
//                   onKeyDown={handleKeyDown}
//                   isInvalid={!!errors.age}
//                 />
//                 <Form.Control.Feedback type="invalid">{errors.age}</Form.Control.Feedback>
//               </Form.Group>
//             </Col>
//           </Row>

//           {/* Address field */}
//           <Row>
//             <Col md={12}>
//               <Form.Group className="mb-3">
//                 <Form.Label>Address</Form.Label>
//                 <Form.Control
//                   as="textarea"
//                   rows={3}
//                   name="address"
//                   value={formData.address}
//                   onChange={handleInputChange}
//                   onKeyDown={handleKeyDown}
//                   isInvalid={!!errors.address}
//                 />
//                 <Form.Control.Feedback type="invalid">{errors.address}</Form.Control.Feedback>
//               </Form.Group>
//             </Col>
//           </Row>

//           {/* Prescription file upload field */}
//           <Form.Group className="mb-3">
//             <Form.Label>Prescription (txt file)</Form.Label>
//             <Form.Control
//               ref={fileInputRef}
//               type="file"
//               name="prescriptionFile"
//               accept=".txt"
//               onChange={handleInputChange}
//               onKeyDown={handleKeyDown}
//               isInvalid={!!errors.prescriptionFile}
//             />
//             <Form.Control.Feedback type="invalid">{errors.prescriptionFile}</Form.Control.Feedback>
//           </Form.Group>

//           {/* Form action buttons */}
//           <div className="d-flex gap-2">
//             <Button variant="primary" type="submit">
//               Submit
//             </Button>
//             <Button variant="secondary" type="button" onClick={resetForm}>
//               Cancel
//             </Button>
//           </div>
//         </Form>
//       </Card.Body>
//     </Card>
//   )
// }

