


"use client"

/**
 * AssignCases Component
 *
 * This component allows administrators to view, filter, and assign cases to radiologists.
 * It provides functionality to:
 * - View unassigned, assigned, and completed cases
 * - Search for specific patients by ID or email
 * - Assign unassigned cases to radiologists
 * - View case details and download associated files
 */
import { useState, useEffect, useCallback } from "react"
import { Card, Table, Button, Modal, Form, Alert, Spinner, Badge, ButtonGroup } from "react-bootstrap"
import api from "../../../utils/api"
import SearchPatient from "../../SearchPatient"
import { useNotifications } from "../../dashboards/sections/Notifications"

const AssignCases = () => {
  // ===== STATE MANAGEMENT =====

  // Tab and filtering state
  const [activeTab, setActiveTab] = useState("unassigned")
  const [allCases, setAllCases] = useState([])
  const [filteredCases, setFilteredCases] = useState([])
  const [searchTerm, setSearchTerm] = useState("")

  // UI state
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Case selection and modal state
  const [selectedCase, setSelectedCase] = useState(null)
  const [showViewModal, setShowViewModal] = useState(false)
  const [showAssignModal, setShowAssignModal] = useState(false)

  // Radiologist assignment state
  const [radiologists, setRadiologists] = useState([])
  const [loadingRadiologists, setLoadingRadiologists] = useState(false)
  const [selectedRadiologist, setSelectedRadiologist] = useState("")
  const [assignmentStatus, setAssignmentStatus] = useState({ show: false, message: "", type: "" })
  const [isAssigning, setIsAssigning] = useState(false)
  const [assignmentSuccess, setAssignmentSuccess] = useState(false)

  // Download state
  const [downloadingPrescription, setDownloadingPrescription] = useState(false)
  const [downloadingReport, setDownloadingReport] = useState(false)
  const [downloadingImage, setDownloadingImage] = useState(false)

  // Add this near the top of the component with other state declarations
  // const { refreshNotifications } = useNotifications()

  // Check for a patient ID in localStorage to search for
  useEffect(() => {
    const patientIdToView = localStorage.getItem("view_case_patient_id")
    const caseStatus = localStorage.getItem("view_case_status")

    if (patientIdToView) {
      // Set the search term to the patient ID
      setSearchTerm(patientIdToView)

      // Set the appropriate tab based on case status
      if (caseStatus === "SUBMITTED") {
        setActiveTab("unassigned")
      } else if (caseStatus === "ASSIGNED") {
        setActiveTab("assigned")
      } else if (caseStatus === "COMPLETED") {
        setActiveTab("completed")
      }

      // Clear the localStorage items
      localStorage.removeItem("view_case_patient_id")
      localStorage.removeItem("view_case_status")
    }
  }, [])

  // ===== DATA FETCHING =====

  /**
   * Fetches all cases from the API
   * Updates the allCases state and filters based on active tab
   */
  const fetchAllCases = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      console.log("Fetching all cases from endpoint: /api/admin/getCases")
      const response = await api.get("/admin/getCases")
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

  /**
   * Fetches available radiologists for case assignment
   */
  const fetchRadiologists = async () => {
    setLoadingRadiologists(true)
    try {
      const response = await api.get("/admin/getRadiologists")
      console.log("Radiologists Response:", response.data)

      if (response.data.success) {
        setRadiologists(response.data.data || [])
      } else {
        setError(response.data.message || "Failed to fetch radiologists")
      }
    } catch (err) {
      console.error("Error fetching radiologists:", err)
      setError(err.response?.data?.message || "An error occurred while fetching radiologists")
    } finally {
      setLoadingRadiologists(false)
    }
  }

  // ===== FILTERING FUNCTIONS =====

  /**
   * Filters cases based on their status (SUBMITTED, ASSIGNED, COMPLETED)
   *
   * @param {Array} cases - Array of case objects
   * @param {string} tab - Current active tab
   */
  const filterCasesByStatus = (cases, tab) => {
    let filtered
    switch (tab) {
      case "unassigned":
        filtered = cases.filter((c) => c.caseStatus === "SUBMITTED")
        break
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
    fetchAllCases()
  }, [fetchAllCases])

  // Update filtered cases when tab, all cases, or search term changes
  useEffect(() => {
    let filtered
    switch (activeTab) {
      case "unassigned":
        filtered = allCases.filter((c) => c.caseStatus === "SUBMITTED")
        break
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
   * Opens the assign case modal and fetches available radiologists
   *
   * @param {Object} caseItem - The case to assign
   */
  const handleShowAssignModal = (caseItem) => {
    setSelectedCase(caseItem)
    setShowAssignModal(true)
    setAssignmentStatus({ show: false, message: "", type: "" })
    setSelectedRadiologist("")
    setAssignmentSuccess(false)
    fetchRadiologists()
  }

  /**
   * Downloads the prescription file for a patient
   *
   * @param {string|number} patientId - The patient ID
   */
  const handleDownloadPrescription = async (patientId) => {
    setDownloadingPrescription(true)
    try {
      // Updated endpoint for downloading prescription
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
   * Assigns a case to a selected radiologist
   * Validates selection and sends assignment request to API
   */
  const handleAssignCase = async () => {
    // Validate selection
    if (!selectedCase || !selectedRadiologist) {
      setAssignmentStatus({
        show: true,
        message: "Please select a radiologist",
        type: "danger",
      })
      return
    }

    setIsAssigning(true)
    try {
      const formData = new FormData()
      formData.append("patientId", selectedCase.patientId)
      formData.append("radiologistId", selectedRadiologist)

      console.log("Sending assignment request:", formData)

      // Use the API function directly instead of axios
      const response = await api.post("/admin/assignCase", formData)
      console.log("Assignment Response:", response.data)

      if (response.data.success) {
        setAssignmentStatus({
          show: true,
          message: response.data.message || "Case assigned successfully",
          type: "success",
        })
        setAssignmentSuccess(true)

        // // Refresh notifications immediately after successful assignment
        // refreshNotifications()

        // Refresh all cases after successful assignment
        setTimeout(() => {
          setShowAssignModal(false)
          fetchAllCases() // Re-fetch all cases to update the lists
        }, 2000)
      } else {
        setAssignmentStatus({
          show: true,
          message: response.data.message || "Assignment failed",
          type: "danger",
        })
      }
    } catch (err) {
      console.error("Error assigning case:", err)
      setAssignmentStatus({
        show: true,
        message: err.response?.data?.message || "An error occurred during assignment",
        type: "danger",
      })
    } finally {
      setIsAssigning(false)
    }
  }

  /**
   * Closes all modals and resets related state
   */
  const handleCloseModals = () => {
    setShowViewModal(false)
    setShowAssignModal(false)
    setSelectedCase(null)
    setSelectedRadiologist("")
    setAssignmentStatus({ show: false, message: "", type: "" })
    setAssignmentSuccess(false)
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
      case "SUBMITTED":
        return "warning"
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
   * In production, this would check submission date against a threshold
   *
   * @param {Object} caseItem - The case to check
   * @returns {boolean} True if the case is new
   */
  const isNewCase = (caseItem) => {
    // For demo purposes, we'll consider cases with IDs ending in odd numbers as "new"
    // In a real app, you would check the submission date
    return caseItem.patientId % 2 !== 0
  }

  // ===== RENDER =====
  return (
    <Card>
      <Card.Body>
        {/* Header with title and tab buttons */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <Card.Title>Case Management</Card.Title>

          <ButtonGroup>
            <Button
              variant={activeTab === "unassigned" ? "primary" : "outline-primary"}
              onClick={() => setActiveTab("unassigned")}
            >
              Unassigned Cases
            </Button>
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
                    <td>{caseItem.assignedToEmail || caseItem.assignedTo || "Not Assigned"}</td>
                    <td>
                      <div className="d-flex gap-2">
                        <Button variant="info" size="sm" onClick={() => handleViewCase(caseItem)}>
                          View
                        </Button>

                        {activeTab === "unassigned" && (
                          <Button variant="primary" size="sm" onClick={() => handleShowAssignModal(caseItem)}>
                            Assign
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

        {/* Assign Case Modal */}
        <Modal show={showAssignModal} onHide={handleCloseModals}>
          <Modal.Header closeButton>
            <Modal.Title>Assign Case to Radiologist</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {assignmentStatus.show && <Alert variant={assignmentStatus.type}>{assignmentStatus.message}</Alert>}

            {selectedCase && (
              <div>
                <p>
                  <strong>Patient:</strong> {selectedCase.patientName} (ID: {selectedCase.patientId})
                </p>

                {loadingRadiologists ? (
                  <div className="text-center">
                    <Spinner animation="border" size="sm" /> Loading radiologists...
                  </div>
                ) : (
                  <Form.Group className="mb-3">
                    <Form.Label>Select Radiologist</Form.Label>
                    <Form.Select value={selectedRadiologist} onChange={(e) => setSelectedRadiologist(e.target.value)}>
                      <option value="">Select a radiologist</option>
                      {radiologists.map((radiologist) => (
                        <option key={radiologist.id} value={radiologist.id}>
                          {radiologist.name} ({radiologist.email})
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                )}
              </div>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModals}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleAssignCase}
              disabled={!selectedRadiologist || loadingRadiologists || isAssigning || assignmentSuccess}
            >
              {isAssigning ? "Assigning..." : "Assign Case"}
            </Button>
          </Modal.Footer>
        </Modal>
      </Card.Body>
    </Card>
  )
}

export default AssignCases

