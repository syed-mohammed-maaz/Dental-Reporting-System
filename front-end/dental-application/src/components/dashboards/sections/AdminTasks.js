"use client"

import { useState } from "react"
import { Card, Button, Modal, Form, Alert, Row, Col } from "react-bootstrap"
import { useFormValidation } from "../../../hooks/useFormValidation"
import { createAdmin } from "../../../utils/api"

const AdminTasks = () => {
  // State for modals
  const [showCreateAdminModal, setShowCreateAdminModal] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState({ show: false, message: "", type: "" })

  // State for create admin form
  const [formData, setFormData] = useState({
    email: "",
    mobileNo: "",
    password: "",
    confirmPassword: "",
  })

  // Form validation for create admin form
  const { errors, validate, handleChange, setErrors } = useFormValidation({
    email: {
      required: "Email is required",
      pattern: {
        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        message: "Invalid email format",
      },
    },
    mobileNo: {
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
  })

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value, type } = e.target

    // Only allow numbers for mobile number
    if (name === "mobileNo" && value !== "" && !/^\d+$/.test(value)) {
      return
    }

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
        // Extract only the required fields for the API
        const { email, mobileNo, password } = formData

        const response = await createAdmin({ email, mobileNo, password })

        if (response.success) {
          setSubmitStatus({
            show: true,
            message: response.message || "Admin account created successfully",
            type: "success",
          })

          // Reset form after successful submission
          setTimeout(() => {
            resetForm()
            setShowCreateAdminModal(false)
          }, 2000)
        } else {
          setSubmitStatus({
            show: true,
            message: response.message || "Failed to create admin account",
            type: "danger",
          })
        }
      } catch (err) {
        console.error("Error creating admin:", err)
        setSubmitStatus({
          show: true,
          message: err.message || "An error occurred while creating admin account",
          type: "danger",
        })
      } finally {
        setIsSubmitting(false)
      }
    }
  }

  // Reset form
  const resetForm = () => {
    setFormData({
      email: "",
      mobileNo: "",
      password: "",
      confirmPassword: "",
    })
    setErrors({})
    setSubmitStatus({ show: false, message: "", type: "" })
  }

  // Handle modal close
  const handleCloseModal = () => {
    setShowCreateAdminModal(false)
    resetForm()
  }

  return (
    <Card>
      <Card.Body>
        <Card.Title className="mb-4">Admin Tasks</Card.Title>

        <Row className="mb-4">
          <Col md={4}>
            <Card className="h-100">
              <Card.Body className="d-flex flex-column">
                <Card.Title>Create Admin Account</Card.Title>
                <Card.Text>Create a new administrator account with full system access.</Card.Text>
                <Button variant="primary" className="mt-auto" onClick={() => setShowCreateAdminModal(true)}>
                  Create Admin
                </Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Additional admin tasks can be added here */}
        </Row>

        {/* Create Admin Modal */}
        <Modal show={showCreateAdminModal} onHide={handleCloseModal}>
          <Modal.Header closeButton>
            <Modal.Title>Create Admin Account</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {submitStatus.show && (
              <Alert variant={submitStatus.type} className="mb-3">
                {submitStatus.message}
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  isInvalid={!!errors.email}
                  placeholder="Enter admin email"
                />
                <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Mobile Number</Form.Label>
                <Form.Control
                  type="text"
                  name="mobileNo"
                  value={formData.mobileNo}
                  onChange={handleInputChange}
                  isInvalid={!!errors.mobileNo}
                  placeholder="Enter 10-digit mobile number"
                  maxLength={10}
                />
                <Form.Control.Feedback type="invalid">{errors.mobileNo}</Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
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
                  isInvalid={!!errors.confirmPassword}
                  placeholder="Confirm password"
                />
                <Form.Control.Feedback type="invalid">{errors.confirmPassword}</Form.Control.Feedback>
              </Form.Group>

              <div className="d-flex justify-content-end gap-2 mt-4">
                <Button variant="secondary" onClick={handleCloseModal}>
                  Cancel
                </Button>
                <Button variant="primary" type="submit" disabled={isSubmitting || submitStatus.type === "success"}>
                  {isSubmitting ? "Creating..." : "Create Admin"}
                </Button>
              </div>
            </Form>
          </Modal.Body>
        </Modal>
      </Card.Body>
    </Card>
  )
}

export default AdminTasks

