"use client"

import { Routes, Route } from "react-router-dom"
import { Row, Col, Card, Spinner, Button } from "react-bootstrap"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import DashboardLayout from "./DashboardLayout"
import Notifications from "./sections/Notifications"
import Settings from "./sections/Settings"
import Radiology from "./sections/Radiology"
import TrackCases from "./sections/TrackCases"
import { useAuth } from "../../contexts/AuthContext"
import { getSubmittedCases } from "../../utils/api"
import { Calendar, FileText, Bell } from "lucide-react"

function UserHome() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const baseRoute = `/dashboard/${user.role}`
  const [dashboardData, setDashboardData] = useState({
    submittedCases: 0,
    assignedCases: 0,
    completedCases: 0,
    loading: true,
    error: null,
  })

  // Fetch dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await getSubmittedCases()

        if (response.success) {
          const cases = response.data || []
          const submittedCases = cases.filter((c) => c.caseStatus === "SUBMITTED").length
          const assignedCases = cases.filter((c) => c.caseStatus === "ASSIGNED").length
          const completedCases = cases.filter((c) => c.caseStatus === "COMPLETED").length

          setDashboardData({
            submittedCases,
            assignedCases,
            completedCases,
            loading: false,
            error: null,
          })
        } else {
          // If no success, set all values to 0 instead of throwing error
          setDashboardData({
            submittedCases: 0,
            assignedCases: 0,
            completedCases: 0,
            loading: false,
            error: null,
          })
        }
      } catch (error) {
        console.error("Error fetching user cases:", error)
        // Instead of showing error, set all values to 0
        setDashboardData({
          submittedCases: 0,
          assignedCases: 0,
          completedCases: 0,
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
          <h1 className="dashboard-title">Dental Clinic Dashboard</h1>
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
                  <Calendar size={24} className="text-primary" />
                </div>
                <div>
                  <h6 className="text-muted mb-1">Upcoming Reports</h6>
                  <Card.Text className="dashboard-card-value">{dashboardData.assignedCases}</Card.Text>
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="dashboard-card mb-4">
              <Card.Body className="d-flex align-items-center">
                <div className="rounded-circle bg-success bg-opacity-10 p-3 me-3">
                  <FileText size={24} className="text-success" />
                </div>
                <div>
                  <h6 className="text-muted mb-1">Completed Reports</h6>
                  <Card.Text className="dashboard-card-value text-success">{dashboardData.completedCases}</Card.Text>
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="dashboard-card mb-4">
              <Card.Body className="d-flex align-items-center">
                <div className="rounded-circle bg-warning bg-opacity-10 p-3 me-3">
                  <Bell size={24} className="text-warning" />
                </div>
                <div>
                  <h6 className="text-muted mb-1">Pending Cases</h6>
                  <Card.Text className="dashboard-card-value text-warning">{dashboardData.submittedCases}</Card.Text>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      <Row className="mt-4">
        <Col md={12}>
          <Card className="mb-4">
            <Card.Body>
              <Card.Title>Quick Actions</Card.Title>
              <div className="d-flex flex-wrap gap-2 mt-3">
                <Button variant="outline-primary" onClick={() => navigate(`${baseRoute}/services/radiology`)}>
                  Upload New Patient Data
                </Button>
                <Button variant="outline-primary" onClick={() => navigate(`${baseRoute}/track-cases`)}>
                  Track Existing Cases
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  )
}

export default function UserDashboard() {
  return (
    <DashboardLayout>
      <Routes>
        <Route path="" element={<UserHome />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="settings" element={<Settings />} />
        <Route path="services/radiology" element={<Radiology />} />
        <Route path="track-cases" element={<TrackCases />} />
      </Routes>
    </DashboardLayout>
  )
}

