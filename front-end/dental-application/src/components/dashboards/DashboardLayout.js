"use client"
import { useState, useEffect } from "react"
import { Nav, Container, Navbar, Button, Modal, Badge } from "react-bootstrap"
import { useAuth } from "../../contexts/AuthContext"
import { useNavigate, useLocation } from "react-router-dom"
import { Home, Bell, Settings, LogOut, ClipboardList, FileSearch, UserCog, Shield, Hospital, User, MenuIcon} from "lucide-react"
import "./Dashboard.css"
import { useNotifications } from "../dashboards/sections/Notifications"

// DashboardLayout component to provide a consistent layout for all dashboard pages
export default function DashboardLayout({ children }) {
  // Get user data, logout function, and loading state from auth contextS
  const { user, logout, isLoading } = useAuth()
  // Get notification count from context
  // const { notificationCount } = useNotifications()
  // Hooks for navigation and location
  const navigate = useNavigate()
  const location = useLocation()
  // Construct the base route
  const baseRoute = `/dashboard/${user.role}`
  // State for collapsed sidebar
  const [collapsed, setCollapsed] = useState(false)
  // State for current time
  const [currentTime, setCurrentTime] = useState(new Date())
  // Add state for logout confirmation modal
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 60000)
    return () => clearInterval(timer)
  }, [])

  // Update the handleLogout function to show confirmation first
  const handleLogout = async () => {
    setShowLogoutConfirm(true)
  }

  // Add a new function to handle the actual logout
  const confirmLogout = async () => {
    setShowLogoutConfirm(false)
    await logout(navigate)
  }

  // Function to check if a given path is currently active
  const isActive = (path) => {
    return location.pathname === `${baseRoute}${path}`
  }

  // Function to navigate to a specific path within the dashboard
  const navigateTo = (path) => {
    navigate(`${baseRoute}${path}`)
  }

  // Define navigation items for each role - simplified to only include what's needed
  const getNavigationItems = () => {
    // Common navigation items for all roles
    const commonItems = [
      {
        title: "Dashboard",
        icon: <Home size={20} />,
        path: "",
        visible: true,
      },
      {
        title: "Notifications",
        icon: <Bell size={20} />,
        path: "/notifications",
        visible: true,
        // badge: notificationCount > 0 ? notificationCount : null,
      },
    ]

    // Role-specific navigation items - simplified
    const roleSpecificItems = {
      admin: [
        {
          title: "User Management",
          icon: <UserCog size={20} />,
          path: "/users",
          visible: true,
        },
        {
          title: "Admin Tasks",
          icon: <Shield size={20} />,
          path: "/admin-tasks",
          visible: true,
        },
        {
          title: "Assign Cases",
          icon: <ClipboardList size={20} />,
          path: "/assign-cases",
          visible: true,
        },
      ],
      radiologist: [
        {
          title: "Manage Cases",
          icon: <ClipboardList size={20} />,
          path: "/manage-cases",
          visible: true,
        },
      ],
      user: [
        {
          title: "Track Cases",
          icon: <FileSearch size={20} />,
          path: "/track-cases",
          visible: true,
        },      {
          title: "Upload Patient",
          icon: <Hospital size={20} />,
          path: "/services/radiology",
          visible: true,
        },
      ],
    }

    // Settings is common but placed at the end
    const footerItems = [
      {
        title: "Settings",
        icon: <Settings size={20} />,
        path: "/settings",
        visible: true,
      },
    ]

    // Combine common items with role-specific items
    return [...commonItems, ...(roleSpecificItems[user.role] || []), ...footerItems]
  }

  // Get navigation items based on user role
  const navigationItems = getNavigationItems()

  // Format date for header
  const formatDate = (date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  // Format time for header
  const formatTime = (date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  // Add the logout confirmation modal
  const logoutModal = (
    <Modal show={showLogoutConfirm} onHide={() => setShowLogoutConfirm(false)} centered>
      <Modal.Header closeButton>
        <Modal.Title>Confirm Logout</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>Are you sure you want to logout?</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={() => setShowLogoutConfirm(false)}>
          No
        </Button>
        <Button variant="primary" onClick={confirmLogout}>
          Yes
        </Button>
      </Modal.Footer>
    </Modal>
  )

  // Update the return statement to include the modal
  return (
    <div className="dashboard-layout">
      {/* Header */}
      <Navbar bg="primary" variant="dark" className="dashboard-header">
        <Container fluid>
          <Navbar.Brand className="d-flex align-items-center"><pre> </pre>
            <Button
              variant="link"
              className="sidebar-toggle me-2 p-0 text-white"
              onClick={() => setCollapsed(!collapsed)}
            >
              <MenuIcon/>
            </Button><pre>  </pre>
            <span >    
               {/* <img
            src="/logo/diagnosis.png"
            alt="Dental Diagnosis System"
            height="40"
            className="me-2"
            onError={(e) => {
              e.target.onerror = null
              e.target.src = "https://via.placeholder.com/40x40?text=DDS"
            }}
          /> */}
           Dental Diagnosis And  Radiologist Reporting System </span>
           {/* DENTAL DIAGNOSIS AND RADIOLOGIST REPORTING SYSTEM</span> */}
          </Navbar.Brand>
          <div className="d-flex align-items-center text-white">
            <div className="me-4 d-none d-md-block">
              <div>{formatDate(currentTime)}</div>
              <div className="text-end">{formatTime(currentTime)}</div>
            </div>
            <div className="user-info">
              <div>{user.email}</div>
              <div className="text-end text-capitalize"><User/> {user.role.toLowerCase() === "user" ? "dental clinic" : user.role}</div>
            </div>
          </div>
        </Container>
      </Navbar>

      <div className="dashboard-container">
        {/* Sidebar navigation */}
        <Nav className={`flex-column sidebar ${collapsed ? "collapsed" : ""}`}>
          {/* Render navigation items based on user role */}
          {navigationItems
            .filter((item) => item.visible)
            .map((item) => (
              <Nav.Link
                key={item.title}
                onClick={() => navigateTo(item.path)}
                active={isActive(item.path)}
                title={collapsed ? item.title : ""}
                className="position-relative"
              >
                {item.icon} <span className="nav-text">{item.title}</span>
                {item.badge && (
                  <Badge
                    bg="danger"
                    pill
                    className={`position-absolute ${collapsed ? "top-0 start-100 translate-middle" : "top-0 end-0 me-2 mt-1"}`}
                  >
                    {item.badge}
                  </Badge>
                )}
              </Nav.Link>
            ))}

          {/* Logout button always at the bottom */}
          <Nav.Link onClick={handleLogout} className="mt-auto" title={collapsed ? "Logout" : ""}>
            <LogOut size={20} /> <span className="nav-text">{isLoading ? "Logging out..." : "Logout"}</span>
          </Nav.Link>
        </Nav>

        {/* Main content area */}
        <div className={`dashboard-content-wrapper`}>
          <Container fluid className="dashboard-content">
            {children}
          </Container>

        </div>
              {/* Logout confirmation modal */}
      {logoutModal}
      </div>
           {/* Footer */}
           <footer className="dashboard-footer">
            <Container fluid>
              <div className="d-flex justify-content-between align-items-center">
                <div className="flex-grow-1 d-flex justify-content-center">© {new Date().getFullYear()} Dental Diagnosis And  Radiologist Reporting System. All rights reserved.</div>
                <div>Version 1.0.0</div>
              </div>
            </Container>
          </footer>
    </div>
  )
}

