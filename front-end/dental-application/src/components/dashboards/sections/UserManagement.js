"use client"

/**
 * UserManagement Component
 *
 * This component allows administrators to manage users in the system.
 * It provides functionality to:
 * - View all users with filtering by role
 * - Search for specific users by name, email, mobile, or ID
 * - Update user information
 * - Delete users (except admin users)
 */
import { useState, useEffect, useCallback } from "react"
import {
  Card,
  Table,
  Button,
  Modal,
  Form,
  Alert,
  Spinner,
  Badge,
  Row,
  Col,
  Dropdown,
  DropdownButton,
} from "react-bootstrap"
import { Edit, Trash2, Filter } from "lucide-react"
import { getAllUsers, deleteUser, updateUser } from "../../../utils/api"
import { useFormValidation } from "../../../hooks/useFormValidation"
import SearchPatient from "../../SearchPatient"

const UserManagement = () => {
  // ===== STATE MANAGEMENT =====

  // Users data state
  const [users, setUsers] = useState([])
  const [filteredUsers, setFilteredUsers] = useState([])

  // UI state
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Search and filter state
  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState("ALL")

  // Modal state
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showUpdateModal, setShowUpdateModal] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)
  const [deleteStatus, setDeleteStatus] = useState({ show: false, message: "", type: "" })
  const [updateStatus, setUpdateStatus] = useState({ show: false, message: "", type: "" })
  const [isDeleting, setIsDeleting] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)

  // Update form state
  const [updateFormData, setUpdateFormData] = useState({
    email: "",
    mobileNo: "",
    name: "",
  })

  // ===== FORM VALIDATION =====

  // Form validation for update form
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
    name: {
      required: "Name is required",
      minLength: {
        value: 3,
        message: "Name must be at least 3 characters",
      },
    },
  })

  // ===== DATA FETCHING =====

  /**
   * Fetches all users from the API
   * Updates the users state
   */
  const fetchUsers = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await getAllUsers()
      if (response.success) {
        setUsers(response.data || [])
        setFilteredUsers(response.data || [])
      } else {
        setError(response.message || "Failed to fetch users")
      }
    } catch (err) {
      console.error("Error fetching users:", err)
      setError(err.message || "An error occurred while fetching users")
    } finally {
      setLoading(false)
    }
  }, [])

  // ===== EFFECT HOOKS =====

  // Fetch users when component mounts
  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  // Filter users based on search term and role filter
  useEffect(() => {
    let result = users

    // Apply role filter
    if (roleFilter !== "ALL") {
      result = result.filter((user) => user.role === roleFilter)
    }

    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      result = result.filter(
        (user) =>
          (user.email && user.email.toLowerCase().includes(term)) ||
          (user.name && user.name.toLowerCase().includes(term)) ||
          (user.mobileNo && user.mobileNo.includes(term)) ||
          (user.id && user.id.toString().includes(term)),
      )
    }

    setFilteredUsers(result)
  }, [users, searchTerm, roleFilter])

  // ===== EVENT HANDLERS =====

  /**
   * Handles search input change
   *
   * @param {Event} e - The input change event
   */
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value)
  }

  /**
   * Handles role filter change
   *
   * @param {string} role - The selected role filter
   */
  const handleRoleFilterChange = (role) => {
    setRoleFilter(role)
  }

  /**
   * Opens the delete confirmation modal for a user
   *
   * @param {Object} user - The user to delete
   */
  const handleShowDeleteModal = (user) => {
    setSelectedUser(user)
    setDeleteStatus({ show: false, message: "", type: "" })
    setShowDeleteModal(true)
  }

  /**
   * Opens the update modal for a user and initializes form data
   *
   * @param {Object} user - The user to update
   */
  const handleShowUpdateModal = (user) => {
    setSelectedUser(user)
    setUpdateFormData({
      email: user.email || "",
      mobileNo: user.mobileNo || "",
      name: user.name || "",
    })
    setUpdateStatus({ show: false, message: "", type: "" })
    setErrors({})
    setShowUpdateModal(true)
  }

  /**
   * Handles update form input changes
   * Validates input for mobile number to allow only digits
   *
   * @param {Event} e - The input change event
   */
  const handleUpdateInputChange = (e) => {
    const { name, value } = e.target

    // Only allow numbers for mobile number
    if (name === "mobileNo" && value !== "" && !/^\d+$/.test(value)) {
      return
    }

    setUpdateFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    handleChange(name, value)
  }

  /**
   * Handles user deletion
   * Sends delete request to API and refreshes user list on success
   */
  const handleDeleteUser = async () => {
    if (!selectedUser) return

    setIsDeleting(true)
    try {
      const response = await deleteUser(selectedUser.id)

      if (response.success) {
        setDeleteStatus({
          show: true,
          message: response.message || "User deleted successfully",
          type: "success",
        })

        // Refresh users list after successful deletion
        setTimeout(() => {
          setShowDeleteModal(false)
          fetchUsers()
        }, 2000)
      } else {
        setDeleteStatus({
          show: true,
          message: response.message || "Failed to delete user",
          type: "danger",
        })
      }
    } catch (err) {
      console.error("Error deleting user:", err)
      setDeleteStatus({
        show: true,
        message: err.message || "An error occurred while deleting user",
        type: "danger",
      })
    } finally {
      setIsDeleting(false)
    }
  }

  /**
   * Handles user update
   * Validates form data and sends update request to API
   *
   * @param {Event} e - The form submission event
   */
  const handleUpdateUser = async (e) => {
    e.preventDefault()

    if (!selectedUser) return

    if (validate(updateFormData)) {
      setIsUpdating(true)
      try {
        const response = await updateUser(selectedUser.id, updateFormData)

        if (response.success) {
          setUpdateStatus({
            show: true,
            message: response.message || "User updated successfully",
            type: "success",
          })

          // Refresh users list after successful update
          setTimeout(() => {
            setShowUpdateModal(false)
            fetchUsers()
          }, 2000)
        } else {
          setUpdateStatus({
            show: true,
            message: response.message || "Failed to update user",
            type: "danger",
          })
        }
      } catch (err) {
        console.error("Error updating user:", err)
        setUpdateStatus({
          show: true,
          message: err.message || "An error occurred while updating user",
          type: "danger",
        })
      } finally {
        setIsUpdating(false)
      }
    }
  }

  /**
   * Closes all modals and resets related state
   */
  const handleCloseModals = () => {
    setShowDeleteModal(false)
    setShowUpdateModal(false)
    setSelectedUser(null)
    setDeleteStatus({ show: false, message: "", type: "" })
    setUpdateStatus({ show: false, message: "", type: "" })
  }

  // ===== UTILITY FUNCTIONS =====

  /**
   * Returns the appropriate badge color based on user role
   *
   * @param {string} role - The user role
   * @returns {string} Bootstrap color variant
   */
  const getRoleBadgeColor = (role) => {
    switch (role) {
      case "ADMIN":
        return "danger"
      case "RADIOLOGIST":
        return "primary"
      case "USER":
        return "success"
      default:
        return "secondary"
    }
  }

  // ===== RENDER =====
  return (
    <Card>
      <Card.Body>
        <Card.Title className="mb-4">User Management</Card.Title>

        {/* Search and Filter Controls */}
        <Row className="mb-4">
          <Col md={6}>
            <SearchPatient
              searchTerm={searchTerm}
              setSearchTerm={(value) => handleSearchChange({ target: { value } })}
              placeholder="Search by name, email, mobile or ID..."
            />
          </Col>
          <Col md={6} className="d-flex justify-content-end">
            <DropdownButton
              id="role-filter-dropdown"
              title={
                <span>
                  <Filter size={18} className="me-2" />
                  {roleFilter === "ALL" ? "All Roles" : roleFilter}
                </span>
              }
              variant="outline-secondary"
            >
              <Dropdown.Item onClick={() => handleRoleFilterChange("ALL")}>All Roles</Dropdown.Item>
              <Dropdown.Item onClick={() => handleRoleFilterChange("ADMIN")}>Admin</Dropdown.Item>
              <Dropdown.Item onClick={() => handleRoleFilterChange("RADIOLOGIST")}>Radiologist</Dropdown.Item>
              <Dropdown.Item onClick={() => handleRoleFilterChange("USER")}>Dental Clinic</Dropdown.Item>
            </DropdownButton>
          </Col>
        </Row>

        {/* Error alert */}
        {error && <Alert variant="danger">{error}</Alert>}

        {/* Loading spinner, empty state, or users table */}
        {loading ? (
          <div className="text-center py-4">
            <Spinner animation="border" role="status">
              <span className="visually-hidden">Loading...</span>
            </Spinner>
          </div>
        ) : filteredUsers.length === 0 ? (
          <Alert variant="info">No users found.</Alert>
        ) : (
          <div className="table-responsive">
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Mobile</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name || "N/A"}</td>
                    <td>{user.email}</td>
                    <td>{user.mobileNo}</td>
                    <td>
              <Badge bg={getRoleBadgeColor(user.role)}>
             {user.role === "USER" ? "DENTAL CLINIC" : user.role}   </Badge>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() => handleShowUpdateModal(user)}
                          disabled={user.role === "ADMIN"}
                          title={user.role === "ADMIN" ? "Cannot update admin users" : "Update user"}
                        >
                          <Edit size={16} />
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleShowDeleteModal(user)}
                          disabled={user.role === "ADMIN"}
                          title={user.role === "ADMIN" ? "Cannot delete admin users" : "Delete user"}
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        <Modal show={showDeleteModal} onHide={handleCloseModals}>
          <Modal.Header closeButton>
            <Modal.Title>Confirm Delete</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {deleteStatus.show && <Alert variant={deleteStatus.type}>{deleteStatus.message}</Alert>}

            {selectedUser && (
              <div>
                <p>Are you sure you want to delete the following user?</p>
                <p>
                  <strong>Name:</strong> {selectedUser.name || "N/A"}
                </p>
                <p>
                  <strong>Email:</strong> {selectedUser.email}
                </p>
                <p>
                  <strong>Role:</strong> {selectedUser.role}
                </p>
                <p className="text-danger">This action cannot be undone.</p>
              </div>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModals}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleDeleteUser}
              disabled={isDeleting || deleteStatus.type === "success"}
            >
              {isDeleting ? "Deleting..." : "Delete User"}
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Update User Modal */}
        <Modal show={showUpdateModal} onHide={handleCloseModals}>
          <Modal.Header closeButton>
            <Modal.Title>Update User</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {updateStatus.show && <Alert variant={updateStatus.type}>{updateStatus.message}</Alert>}

            {selectedUser && (
              <Form onSubmit={handleUpdateUser}>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={updateFormData.email}
                    onChange={handleUpdateInputChange}
                    isInvalid={!!errors.email}
                    placeholder="Enter email"
                  />
                  <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Mobile Number</Form.Label>
                  <Form.Control
                    type="text"
                    name="mobileNo"
                    value={updateFormData.mobileNo}
                    onChange={handleUpdateInputChange}
                    isInvalid={!!errors.mobileNo}
                    placeholder="Enter 10-digit mobile number"
                    maxLength={10}
                  />
                  <Form.Control.Feedback type="invalid">{errors.mobileNo}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={updateFormData.name}
                    onChange={handleUpdateInputChange}
                    isInvalid={!!errors.name}
                    placeholder="Enter name"
                  />
                  <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                </Form.Group>

                <div className="d-flex justify-content-end gap-2 mt-4">
                  <Button variant="secondary" onClick={handleCloseModals}>
                    Cancel
                  </Button>
                  <Button variant="primary" type="submit" disabled={isUpdating || updateStatus.type === "success"}>
                    {isUpdating ? "Updating..." : "Update User"}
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

export default UserManagement




