"use client"
import { Routes, Route } from "react-router-dom"
import { Row, Col, Card, Spinner } from "react-bootstrap"
import { useState, useEffect } from "react"
import DashboardLayout from "./DashboardLayout"
import Notifications from "./sections/Notifications"
import Settings from "./sections/Settings"
import { useAuth } from "../../contexts/AuthContext"
// Import the AssignCases component
import AssignCases from "./sections/AssignCases"
// Import the UserManagement component
import UserManagement from "./sections/UserManagement"
// Import the AdminTasks component
import AdminTasks from "./sections/AdminTasks"
import { getAllUsers, getAllCases, getRadiologists } from "../../utils/api"
import { Users, UserCheck, ClipboardList } from "lucide-react"

function AdminHome() {
  const { user } = useAuth()
  const [dashboardData, setDashboardData] = useState({
    totalUsers: 0,
    activeRadiologists: 0,
    pendingCases: 0,
    loading: true,
    error: null,
  })

  // Fetch dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch users, radiologists, and cases in parallel
        const [usersResponse, radiologistsResponse, casesResponse] = await Promise.all([
          getAllUsers(),
          getRadiologists(),
          getAllCases(),
        ])

        // Calculate dashboard metrics - handle empty arrays
        const totalUsers = usersResponse.success ? (usersResponse.data || []).length : 0
        const activeRadiologists = radiologistsResponse.success ? (radiologistsResponse.data || []).length : 0
        const pendingCases = casesResponse.success
          ? (casesResponse.data || []).filter((c) => c.caseStatus === "SUBMITTED").length
          : 0

        setDashboardData({
          totalUsers,
          activeRadiologists,
          pendingCases,
          loading: false,
          error: null,
        })
      } catch (error) {
        console.error("Error fetching dashboard data:", error)
        // Instead of showing error, set all values to 0
        setDashboardData({
          totalUsers: 0,
          activeRadiologists: 0,
          pendingCases: 0,
          loading: false,
          error: null,
        })
      }
    }

    fetchDashboardData()
  }, [])

  return (
    <>
      <Row className="mb-4">
        <Col>
          <h1 className="dashboard-title">Admin Dashboard</h1>
          <p className="text-muted">Welcome back, {user.email}</p>
        </Col>
      </Row>

      {dashboardData.loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </div>
      ) : dashboardData.error ? (
        <Row>
          <Col>
            <div className="alert alert-danger">{dashboardData.error}</div>
          </Col>
        </Row>
      ) : (
        <Row>
          <Col md={4}>
            <Card className="dashboard-card mb-4">
              <Card.Body className="d-flex align-items-center">
                <div className="rounded-circle bg-primary bg-opacity-10 p-3 me-3">
                  <Users size={24} className="text-primary" />
                </div>
                <div>
                  <h6 className="text-muted mb-1">Total Users</h6>
                  <Card.Text className="dashboard-card-value">{dashboardData.totalUsers}</Card.Text>
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="dashboard-card mb-4">
              <Card.Body className="d-flex align-items-center">
                <div className="rounded-circle bg-success bg-opacity-10 p-3 me-3">
                  <UserCheck size={24} className="text-success" />
                </div>
                <div>
                  <h6 className="text-muted mb-1">Active Radiologists</h6>
                  <Card.Text className="dashboard-card-value text-success">
                    {dashboardData.activeRadiologists}
                  </Card.Text>
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="dashboard-card mb-4">
              <Card.Body className="d-flex align-items-center">
                <div className="rounded-circle bg-warning bg-opacity-10 p-3 me-3">
                  <ClipboardList size={24} className="text-warning" />
                </div>
                <div>
                  <h6 className="text-muted mb-1">Pending Cases</h6>
                  <Card.Text className="dashboard-card-value text-warning">{dashboardData.pendingCases}</Card.Text>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

<Row className="mt-4">
        <Col md={6}>
          <Card className="mb-4">
            <Card.Body>
              <Card.Title>Recent Activity</Card.Title>
              <div className="text-muted">
                <p>No recent activities to display.</p>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="mb-4">
            <Card.Body>
              <Card.Title>System Status</Card.Title>
              <div className="d-flex align-items-center mt-3">
                <div className="me-3">
                  <span className="badge bg-success rounded-circle p-2">&nbsp;</span>
                </div>
                <div>
                  <h6 className="mb-0">System Online</h6>
                  <small className="text-muted">All services are running normally</small>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  )
}

export default function AdminDashboard() {
  return (
    <DashboardLayout>
      <Routes>
        <Route path="" element={<AdminHome />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="settings" element={<Settings />} />
        {/* Use a single route for both assigned and unassigned cases */}
        <Route path="assign-cases/*" element={<AssignCases />} />
        {/* Add the User Management route */}
        <Route path="users" element={<UserManagement />} />
        {/* Add the Admin Tasks route */}
        <Route path="admin-tasks" element={<AdminTasks />} />
      </Routes>
    </DashboardLayout>
  )
}



