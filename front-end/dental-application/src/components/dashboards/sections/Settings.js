"use client"

import { useState, useEffect } from "react"
import { Card, Form, Button, Alert } from "react-bootstrap"
import { SmileIcon as Tooth } from "lucide-react"

export default function Settings() {
  const [fontSize, setFontSize] = useState(() => {
    return localStorage.getItem("fontSizePreference") || "medium"
  })
  const [showAlert, setShowAlert] = useState(false)

  // Apply font size on component mount
  useEffect(() => {
    applyFontSize(fontSize)
  }, [fontSize])

  const applyFontSize = (size) => {
    const rootElement = document.documentElement
    switch (size) {
      case "small":
        rootElement.style.fontSize = "14px"
        break
      case "medium":
        rootElement.style.fontSize = "16px"
        break
      case "large":
        rootElement.style.fontSize = "18px"
        break
      default:
        rootElement.style.fontSize = "16px"
    }
  }

  const handleFontSizeChange = (e) => {
    setFontSize(e.target.value)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    localStorage.setItem("fontSizePreference", fontSize)
    setShowAlert(true)

    // Hide alert after 3 seconds
    setTimeout(() => {
      setShowAlert(false)
      // Refresh the page to apply changes globally
      window.location.reload()
    }, 3000)
  }

  return (
    <Card>
      <Card.Body>
        <div className="d-flex align-items-center mb-4">
          <Tooth size={24} className="me-2 text-primary" />
          <Card.Title className="mb-0">Application Settings</Card.Title>
        </div>

        {showAlert && (
          <Alert variant="success" className="mb-4">
            Settings saved successfully! The page will refresh in a moment...
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-4">
            <Form.Label>Font Size</Form.Label>
            <div className="mb-3">
              <Form.Check
                type="radio"
                id="fontSize-small"
                name="fontSize"
                value="small"
                checked={fontSize === "small"}
                onChange={handleFontSizeChange}
                label="Small"
                className="mb-2"
              />
              <Form.Check
                type="radio"
                id="fontSize-medium"
                name="fontSize"
                value="medium"
                checked={fontSize === "medium"}
                onChange={handleFontSizeChange}
                label="Medium (Default)"
                className="mb-2"
              />
              <Form.Check
                type="radio"
                id="fontSize-large"
                name="fontSize"
                value="large"
                checked={fontSize === "large"}
                onChange={handleFontSizeChange}
                label="Large"
              />
            </div>
            <div className="mt-3 p-3 border rounded bg-light">
              <p className="mb-0">Preview: This is how text will appear throughout the application.</p>
            </div>
          </Form.Group>

          <Button type="submit" variant="primary">
            Save Settings
          </Button>
        </Form>
      </Card.Body>
    </Card>
  )
}

