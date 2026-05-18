"use client"

import { Routes, Route } from "react-router-dom"
import { Row, Col, Card, Spinner } from "react-bootstrap"
import { useState, useEffect } from "react"
import DashboardLayout from "./DashboardLayout"
import Notifications from "./sections/Notifications"
import Settings from "./sections/Settings"
import Radiology from "./sections/Radiology"
import ManageCases from "./sections/ManageCases"
import { useAuth } from "../../contexts/AuthContext"
import { getRadiologistCases } from "../../utils/api"
import { ClipboardCheck, Clock, Users } from "lucide-react"

function RadiologistHome() {
  const { user } = useAuth()
  const [dashboardData, setDashboardData] = useState({
    pendingReports: 0,
    completedReports: 0,
    totalPatients: 0,
    loading: true,
    error: null,
  })

  // Fetch dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await getRadiologistCases()
      

        if (response.success) {
          const cases = response.data || []
          const pendingReports = cases.filter((c) => c.caseStatus === "ASSIGNED").length
          const completedReports = cases.filter((c) => c.caseStatus === "COMPLETED").length
          const totalPatients = cases.length

          setDashboardData({
            pendingReports,
            completedReports,
            totalPatients,
            loading: false,
            error: null,
          })
        } else {
          // If no success, set all values to 0 instead of throwing error
          setDashboardData({
            pendingReports: 0,
            completedReports: 0,
            totalPatients: 0,
            loading: false,
            error: null,
          })
        }
      } catch (error) {
        console.error("Error fetching radiologist cases:", error)
        // Instead of showing error, set all values to 0
        setDashboardData({
          pendingReports: 0,
          completedReports: 0,
          totalPatients: 0,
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
          <h1 className="dashboard-title">Radiologist Dashboard</h1>
          <p className="text-muted">Welcome back, Dr. {user.email}</p>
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
                <div className="rounded-circle bg-warning bg-opacity-10 p-3 me-3">
                  <Clock size={24} className="text-warning" />
                </div>
                <div>
                  <h6 className="text-muted mb-1">Pending Reports</h6>
                  <Card.Text className="dashboard-card-value text-warning">{dashboardData.pendingReports}</Card.Text>
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="dashboard-card mb-4">
              <Card.Body className="d-flex align-items-center">
                <div className="rounded-circle bg-success bg-opacity-10 p-3 me-3">
                  <ClipboardCheck size={24} className="text-success" />
                </div>
                <div>
                  <h6 className="text-muted mb-1">Completed Reports</h6>
                  <Card.Text className="dashboard-card-value text-success">{dashboardData.completedReports}</Card.Text>
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="dashboard-card mb-4">
              <Card.Body className="d-flex align-items-center">
                <div className="rounded-circle bg-primary bg-opacity-10 p-3 me-3">
                  <Users size={24} className="text-primary" />
                </div>
                <div>
                  <h6 className="text-muted mb-1">Total Patients</h6>
                  <Card.Text className="dashboard-card-value">{dashboardData.totalPatients}</Card.Text>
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
              <Card.Title>Recent Cases</Card.Title>
              {dashboardData.pendingReports > 0 ? (
                <div className="alert alert-warning mt-3">
                  You have {dashboardData.pendingReports} pending reports to complete. Please visit the Manage Cases
                  section.
                </div>
              ) : (
                <div className="text-muted mt-3">
                  <p>No pending cases to display.</p>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  )
}

export default function RadiologistDashboard() {
  return (
    <DashboardLayout>
      <Routes>
        <Route path="" element={<RadiologistHome />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="settings" element={<Settings />} />
        {/* <Route path="services/radiology" element={<Radiology />} /> */}
        <Route path="manage-cases" element={<ManageCases />} />
      </Routes>
    </DashboardLayout>
  )
}

