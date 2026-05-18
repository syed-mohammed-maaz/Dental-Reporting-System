


"use client"

/**
 * ManageCases Component
 *
 * This component allows radiologists to manage their assigned cases.
 * It provides functionality to:
 * - View assigned and completed cases
 * - Search for specific patients by ID or email
 * - Generate reports for assigned cases
 * - View case details and download associated files
 * - Highlight new cases for better visibility
 */
import { useState, useEffect, useCallback } from "react"
import { Card, Table, Button, Modal, Form, Alert, Spinner, Badge, ButtonGroup } from "react-bootstrap"
import { useAuth } from "../../../contexts/AuthContext"
import api from "../../../utils/api"
import SearchPatient from "../../SearchPatient"
import { useNotifications } from "../../dashboards/sections/Notifications"

const ManageCases = () => {
  // ===== STATE MANAGEMENT =====

  const { user } = useAuth()

  // Tab and filtering state
  const [activeTab, setActiveTab] = useState("assigned")
  const [allCases, setAllCases] = useState([])
  const [filteredCases, setFilteredCases] = useState([])
  const [searchTerm, setSearchTerm] = useState("")

  // UI state
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Case selection and modal state
  const [selectedCase, setSelectedCase] = useState(null)
  const [showViewModal, setShowViewModal] = useState(false)
  const [showReportModal, setShowReportModal] = useState(false)

  // Report generation state
  const [submittingReport, setSubmittingReport] = useState(false)
  const [reportStatus, setReportStatus] = useState({ show: false, message: "", type: "" })
  const [reportSubmitted, setReportSubmitted] = useState(false)

  // Download state
  const [downloadingPrescription, setDownloadingPrescription] = useState(false)
  const [downloadingReport, setDownloadingReport] = useState(false)
  const [downloadingImage, setDownloadingImage] = useState(false)

  // Report form data
  const [reportData, setReportData] = useState({
    patientId: "",
    caseDescription: "",
    findings: "",
    impression: "",
    recommendations: "",
    additionalComments: "",
  })

  const [patientIdToView, setPatientIdToView] = useState(null)
  const [caseStatusFromStorage, setCaseStatusFromStorage] = useState(null)

  // const { refreshNotifications } = useNotifications()

  // Check for a patient ID in localStorage to search for
  useEffect(() => {
    const storedPatientId = localStorage.getItem("view_case_patient_id")
    const storedCaseStatus = localStorage.getItem("view_case_status")

    if (storedPatientId) {
      setPatientIdToView(storedPatientId)
    }
    if (storedCaseStatus) {
      setCaseStatusFromStorage(storedCaseStatus)
    }

    // Clear the localStorage items regardless of whether they exist
    localStorage.removeItem("view_case_patient_id")
    localStorage.removeItem("view_case_status")
  }, [])

  useEffect(() => {
    if (patientIdToView) {
      // Set the search term to the patient ID
      setSearchTerm(patientIdToView)

      // Set the appropriate tab based on case status
      if (caseStatusFromStorage === "ASSIGNED") {
        setActiveTab("assigned")
      } else if (caseStatusFromStorage === "COMPLETED") {
        setActiveTab("completed")
      }
    }
  }, [patientIdToView, caseStatusFromStorage])

  // ===== DATA FETCHING =====

  /**
   * Fetches all assigned cases from the API for the current radiologist
   * Updates the allCases state and filters based on active tab
   */
  const fetchAssignedCases = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      console.log("Fetching assigned cases from endpoint: /api/radiologist/getAssignedCases")
      const response = await api.get("/radiologist/getAssignedCases")
      console.log("Cases Response:", response.data)

      if (response.data.success) {
        const cases = response.data.data || []
        setAllCases(cases)
        filterCasesByStatus(cases, activeTab)
      } else {
        setError(response.data.message || "Failed to fetch cases")
      }
    } catch (err) {
      console.error("Error fetching cases:", err)
      setError(err.response?.data?.message || "An error occurred while fetching cases")
    } finally {
      setLoading(false)
    }
  }, [activeTab])

  // ===== FILTERING FUNCTIONS =====

  /**
   * Filters cases based on their status (ASSIGNED, COMPLETED)
   *
   * @param {Array} cases - Array of case objects
   * @param {string} tab - Current active tab
   */
  const filterCasesByStatus = (cases, tab) => {
    let filtered
    switch (tab) {
      case "assigned":
        filtered = cases.filter((c) => c.caseStatus === "ASSIGNED")
        break
      case "completed":
        filtered = cases.filter((c) => c.caseStatus === "COMPLETED")
        break
      default:
        filtered = cases
    }
    setFilteredCases(filtered)
  }

  /**
   * Filters cases based on search term (patient ID or email)
   *
   * @param {Array} cases - Array of case objects
   * @param {string} term - Search term
   * @returns {Array} Filtered cases
   */
  const filterCasesBySearch = (cases, term) => {
    if (!term) return cases

    const lowerTerm = term.toLowerCase()
    return cases.filter(
      (caseItem) =>
        caseItem.patientId.toString().includes(lowerTerm) ||
        (caseItem.email && caseItem.email.toLowerCase().includes(lowerTerm)),
    )
  }

  // ===== EFFECT HOOKS =====

  // Fetch cases when component mounts or active tab changes
  useEffect(() => {
    fetchAssignedCases()
  }, [fetchAssignedCases])

  // Update filtered cases when tab, all cases, or search term changes
  useEffect(() => {
    let filtered
    switch (activeTab) {
      case "assigned":
        filtered = allCases.filter((c) => c.caseStatus === "ASSIGNED")
        break
      case "completed":
        filtered = allCases.filter((c) => c.caseStatus === "COMPLETED")
        break
      default:
        filtered = allCases
    }

    // Apply search filter
    filtered = filterCasesBySearch(filtered, searchTerm)

    // Sort to put new cases at the top
    filtered.sort((a, b) => {

    // If updatedAt exists on both objects, use it for sorting
    if (a.updatedAt && b.updatedAt) {
      return new Date(b.updatedAt) - new Date(a.updatedAt)
    }
      const aIsNew = isNewCase(a)
      const bIsNew = isNewCase(b)

      if (aIsNew && !bIsNew) return -1
      if (!aIsNew && bIsNew) return 1

      // If both cases have the same "new" status, sort by patient ID (small to big)
      return Number.parseInt(b.patientId) - Number.parseInt(a.patientId)
    })


    setFilteredCases(filtered)
  }, [activeTab, allCases, searchTerm])

  // ===== EVENT HANDLERS =====

  /**
   * Opens the view case modal with the selected case
   *
   * @param {Object} caseItem - The case to view
   */
  const handleViewCase = (caseItem) => {
    setSelectedCase(caseItem)
    setShowViewModal(true)
  }

  /**
   * Opens the report generation modal and initializes form data
   *
   * @param {Object} caseItem - The case to generate a report for
   */
  const handleShowReportModal = (caseItem) => {
    setSelectedCase(caseItem)
    // Reset form data for new case
    setReportData({
      patientId: caseItem.patientId,
      caseDescription: `Case for patient ${caseItem.patientName} from ${caseItem.centerName}`,
      findings: "",
      impression: "",
      recommendations: "",
      additionalComments: "",
    })
    setReportStatus({ show: false, message: "", type: "" })
    setReportSubmitted(false)
    setShowReportModal(true)
  }

  /**
   * Downloads the prescription file for a patient
   *
   * @param {string|number} patientId - The patient ID
   */
  const handleDownloadPrescription = async (patientId) => {
    setDownloadingPrescription(true)
    try {
      const response = await api.get(`/patients/downloadPrescription/${patientId}`, {
        responseType: "blob",
      })

      // Create a URL for the blob
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement("a")
      link.href = url
      link.setAttribute("download", `prescription_${patientId}.txt`)
      document.body.appendChild(link)
      link.click()

      // Clean up
      link.parentNode.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (err) {
      console.error("Error downloading prescription:", err)
      setError("Failed to download prescription")
    } finally {
      setDownloadingPrescription(false)
    }
  }

  /**
   * Downloads the report file for a patient
   *
   * @param {string|number} patientId - The patient ID
   */
  const handleDownloadReport = async (patientId) => {
    setDownloadingReport(true)
    try {
      const response = await api.get(`/patients/downloadReport/${patientId}`, {
        responseType: "blob",
      })

      // Create a URL for the blob
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement("a")
      link.href = url
      link.setAttribute("download", `report_${patientId}.pdf`)
      document.body.appendChild(link)
      link.click()

      // Clean up
      link.parentNode.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (err) {
      console.error("Error downloading report:", err)
      setError("Failed to download report")
    } finally {
      setDownloadingReport(false)
    }
  }

  /**
   * Downloads the image file for a patient
   *
   * @param {string|number} patientId - The patient ID
   */
  const handleDownloadImage = async (patientId) => {
    setDownloadingImage(true)
    try {
      const response = await api.get(`/patients/downloadImage/${patientId}`, {
        responseType: "blob",
      })

      // Create a URL for the blob
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement("a")
      link.href = url
      link.setAttribute("download", `patient_image_${patientId}.jpg`)
      document.body.appendChild(link)
      link.click()

      // Clean up
      link.parentNode.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (err) {
      console.error("Error downloading image:", err)
      setError("Failed to download image")
    } finally {
      setDownloadingImage(false)
    }
  }

  /**
   * Handles changes to the report form inputs
   *
   * @param {Event} e - The input change event
   */
  const handleReportInputChange = (e) => {
    const { name, value } = e.target
    setReportData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  /**
   * Validates the report form data
   * Checks that all required fields are filled
   *
   * @returns {boolean} True if the form is valid
   */
  const validateReportForm = () => {
    const { caseDescription, findings, impression, recommendations, additionalComments } = reportData
    if (!caseDescription || !findings || !impression || !recommendations || !additionalComments) {
      setReportStatus({
        show: true,
        message: "Please fill in all fields including additional comments",
        type: "danger",
      })
      return false
    }
    return true
  }

  const handleSubmitReport = async (e) => {
    e.preventDefault()

    // Validate form
    if (!validateReportForm()) {
      return
    }

    setSubmittingReport(true)
    try {
      // Ensure all required fields are included with the correct field names
      const completeReportData = {
        patientId: selectedCase.patientId,
        caseDescription: reportData.caseDescription,
        findings: reportData.findings,
        impression: reportData.impression,
        recommendations: reportData.recommendations,
        additionalComments: reportData.additionalComments,
      }

      console.log("Sending report data:", completeReportData)

      const response = await api.post("/radiologist/generateReport", completeReportData)
      console.log("Report Submission Response:", response.data)

      if (response.data.success) {
        setReportStatus({
          show: true,
          message: response.data.message || "Report generated successfully!",
          type: "success",
        })
        setReportSubmitted(true)



        // Refresh cases after successful submission
        setTimeout(() => {
          setShowReportModal(false)
          fetchAssignedCases() // Re-fetch all cases to update the lists
        }, 2000)
      } else {
        setReportStatus({
          show: true,
          message: response.data.message || "Failed to generate report",
          type: "danger",
        })
      }
    } catch (err) {
      console.error("Error submitting report:", err)
      setReportStatus({
        show: true,
        message: err.response?.data?.message || "An error occurred while generating the report",
        type: "danger",
      })
    } finally {
      setSubmittingReport(false)
    }
  }

  /**
   * Closes all modals and resets related state
   */
  const handleCloseModals = () => {
    setShowViewModal(false)
    setShowReportModal(false)
    setSelectedCase(null)
    setReportStatus({ show: false, message: "", type: "" })
    setReportSubmitted(false)
    // Clear report form data
    setReportData({
      patientId: "",
      caseDescription: "",
      findings: "",
      impression: "",
      recommendations: "",
      additionalComments: "",
    })
  }

  // ===== UTILITY FUNCTIONS =====

  /**
   * Returns the appropriate badge color based on case status
   *
   * @param {string} status - The case status
   * @returns {string} Bootstrap color variant
   */
  const getStatusBadgeColor = (status) => {
    switch (status) {
      case "ASSIGNED":
        return "primary"
      case "COMPLETED":
        return "success"
      default:
        return "secondary"
    }
  }

  /**
   * Determines if a case is new
   * For demo purposes, cases with odd IDs are considered "new"
   * In production, this would check the assignment date against a threshold
   *
   * @param {Object} caseItem - The case to check
   * @returns {boolean} True if the case is new
   */
  const isNewCase = (caseItem) => {
    // For demo purposes, we'll consider cases with IDs ending in odd numbers as "new"
    // In a real app, you would check the assignment date
    return caseItem.patientId % 2 !== 0
  }

  // ===== RENDER =====
  return (
    <Card>
      <Card.Body>
        {/* Header with title and tab buttons */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <Card.Title>Manage Cases</Card.Title>

          <ButtonGroup>
            <Button
              variant={activeTab === "assigned" ? "primary" : "outline-primary"}
              onClick={() => setActiveTab("assigned")}
            >
              Assigned Cases
            </Button>
            <Button
              variant={activeTab === "completed" ? "primary" : "outline-primary"}
              onClick={() => setActiveTab("completed")}
            >
              Completed Cases
            </Button>
          </ButtonGroup>
        </div>

        {/* Search input */}
        <SearchPatient searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        {/* Error alert */}
        {error && <Alert variant="danger">{error}</Alert>}

        {/* Loading spinner, empty state, or cases table */}
        {loading ? (
          <div className="text-center py-4">
            <Spinner animation="border" role="status">
              <span className="visually-hidden">Loading...</span>
            </Spinner>
          </div>
        ) : filteredCases.length === 0 ? (
          <Alert variant="info">No {activeTab} cases found.</Alert>
        ) : (
          <div className="table-responsive">
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>Patient ID</th>
                  <th>Patient Name</th>
                  <th>Center Name</th>
                  <th>Status</th>
                  <th>Assigned To</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCases.map((caseItem) => (
                  <tr key={caseItem.patientId}>
                    <td>{caseItem.patientId}</td>
                    <td>{caseItem.patientName}</td>
                    <td>{caseItem.centerName}</td>
                    <td>
                      <Badge bg={getStatusBadgeColor(caseItem.caseStatus)}>{caseItem.caseStatus}</Badge>
                    </td>
                    <td>{caseItem.assignedTo}</td>
                    <td>
                      <div className="d-flex gap-2">
                        <Button variant="info" size="sm" onClick={() => handleViewCase(caseItem)}>
                          View
                        </Button>

                        {activeTab === "assigned" && (
                          <Button variant="primary" size="sm" onClick={() => handleShowReportModal(caseItem)}>
                            Generate Report
                          </Button>
                        )}

                        {activeTab === "completed" && (
                          <Button
                            variant="success"
                            size="sm"
                            onClick={() => handleDownloadReport(caseItem.patientId)}
                            disabled={downloadingReport}
                          >
                            {downloadingReport ? "Downloading..." : "Download Report"}
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}

        {/* View Case Modal */}
        <Modal show={showViewModal} onHide={handleCloseModals} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Case Details</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedCase && (
              <div>
                <h5>Patient Information</h5>
                <Table bordered>
                  <tbody>
                    <tr>
                      <th>Patient ID</th>
                      <td>{selectedCase.patientId}</td>
                    </tr>
                    <tr>
                      <th>Patient Name</th>
                      <td>{selectedCase.patientName}</td>
                    </tr>
                    <tr>
                      <th>Patient Email</th>
                      <td>{selectedCase.email || "N/A"}</td>
                    </tr>
                    <tr>
                      <th>Patient Mobile</th>
                      <td>{selectedCase.mobileNo || "N/A"}</td>
                    </tr>
                    <tr>
                      <th>Patient Age</th>
                      <td>{selectedCase.age || "N/A"}</td>
                    </tr>
                    <tr>
                      <th>Patient Gender</th>
                      <td>{selectedCase.gender || "N/A"}</td>
                    </tr>
                    <tr>
                      <th>Center Name</th>
                      <td>{selectedCase.centerName}</td>
                    </tr>
                    <tr>
                      <th>Center Email</th>
                      <td>{selectedCase.assignedBy || "N/A"}</td>
                    </tr>
                    <tr>
                      <th>Assigned To</th>
                      <td>{selectedCase.assignedToEmail || selectedCase.assignedTo || "Not Assigned"}</td>
                    </tr>
                    <tr>
                      <th>Status</th>
                      <td>
                        <Badge bg={getStatusBadgeColor(selectedCase.caseStatus)}>{selectedCase.caseStatus}</Badge>
                      </td>
                    </tr>
                  </tbody>
                </Table>

                {/* Download buttons */}
                <div className="mt-3 d-flex gap-2">
                  <Button
                    variant="secondary"
                    onClick={() => handleDownloadPrescription(selectedCase.patientId)}
                    disabled={downloadingPrescription}
                  >
                    {downloadingPrescription ? "Downloading..." : "Download Prescription"}
                  </Button>

                  <Button
                    variant="info"
                    onClick={() => handleDownloadImage(selectedCase.patientId)}
                    disabled={downloadingImage}
                  >
                    {downloadingImage ? "Downloading..." : "Download Image"}
                  </Button>

                  {selectedCase.caseStatus === "COMPLETED" && (
                    <Button
                      variant="success"
                      onClick={() => handleDownloadReport(selectedCase.patientId)}
                      disabled={downloadingReport}
                    >
                      {downloadingReport ? "Downloading..." : "Download Report"}
                    </Button>
                  )}
                </div>
              </div>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModals}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Generate Report Modal */}
        <Modal show={showReportModal} onHide={handleCloseModals} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Generate Radiology Report</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {reportStatus.show && <Alert variant={reportStatus.type}>{reportStatus.message}</Alert>}

            {selectedCase && (
              <Form onSubmit={handleSubmitReport}>
                <p>
                  <strong>Patient:</strong> {selectedCase.patientName} (ID: {selectedCase.patientId})
                </p>

                <Form.Group className="mb-3">
                  <Form.Label>Case Description</Form.Label>
                  <Form.Control
                    type="text"
                    name="caseDescription"
                    value={reportData.caseDescription}
                    onChange={handleReportInputChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Findings</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="findings"
                    value={reportData.findings}
                    onChange={handleReportInputChange}
                    placeholder="Enter detailed findings"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Impression</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    name="impression"
                    value={reportData.impression}
                    onChange={handleReportInputChange}
                    placeholder="Enter your impression"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Recommendations</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    name="recommendations"
                    value={reportData.recommendations}
                    onChange={handleReportInputChange}
                    placeholder="Enter your recommendations"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Additional Comments</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    name="additionalComments"
                    value={reportData.additionalComments}
                    onChange={handleReportInputChange}
                    placeholder="Enter any additional comments (required)"
                    required
                  />
                </Form.Group>

                <div className="d-flex justify-content-end gap-2">
                  <Button variant="secondary" onClick={handleCloseModals}>
                    Cancel
                  </Button>
                  <Button variant="primary" type="submit" disabled={submittingReport || reportSubmitted}>
                    {submittingReport ? "Submitting Report..." : "Submit Report"}
                  </Button>
                </div>
              </Form>
            )}
          </Modal.Body>
        </Modal>
      </Card.Body>
    </Card>
  )
}

export default ManageCases



