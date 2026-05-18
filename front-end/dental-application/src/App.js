"use client"

import { BrowserRouter as Router, useNavigate } from "react-router-dom"
import { AuthProvider } from "./contexts/AuthContext"
import "bootstrap/dist/css/bootstrap.min.css"
import AppContent from "./AppContent"
import setupAxiosInterceptors from "./utils/axiosInterceptor"
import { useEffect } from "react"
// Import the notification debug utility
import "./utils/notificationDebug"


function App() {
  // Apply display settings from localStorage
  useEffect(() => {
    try {
      const displaySettings = JSON.parse(localStorage.getItem("display_settings") || "{}")

      // Apply font size
      if (displaySettings.fontSize) {
        document.body.setAttribute("data-font-size", displaySettings.fontSize)
      }

      // Apply compact view
      if (displaySettings.compactView) {
        document.body.classList.add("compact-view")
      } else {
        document.body.classList.remove("compact-view")
      }

      // Apply animation settings
      if (displaySettings.animateTransitions === false) {
        document.body.classList.add("animate-transitions-disabled")
      } else {
        document.body.classList.remove("animate-transitions-disabled")
      }
    } catch (error) {
      console.error("Error applying display settings:", error)
    }
  }, [])

  return (
    <Router>
      <AuthProvider>
          <AxiosInterceptorSetup />
          <AppContent />
      </AuthProvider>
    </Router>
  )
}

function AxiosInterceptorSetup() {
  const navigate = useNavigate()

  useEffect(() => {
    setupAxiosInterceptors(navigate)
  }, [navigate])

  return null
}

export default App



