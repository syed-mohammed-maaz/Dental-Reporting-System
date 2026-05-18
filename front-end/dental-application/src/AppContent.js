import { Routes, Route, Navigate } from "react-router-dom"
import Login from "./components/auth/Login"
import RoleSelection from "./components/auth/RoleSelection"
import DentalClinicForm from "./components/auth/DentalClinicForm"
import RadiologistForm from "./components/auth/RadiologistForm"
import ResetPassword from "./components/auth/ResetPassword"
import ForgotPassword from "./components/auth/ForgotPassword"
import ProtectedRoute from "./components/ProtectedRoute"
import AdminDashboard from "./components/dashboards/AdminDashboard"
import RadiologistDashboard from "./components/dashboards/RadiologistDashboard"
import UserDashboard from "./components/dashboards/UserDashboard"
import TermsOfService from "./common/TermsOfService"
import PrivacyPolicy from "./common/PrivacyPolicy"
import ContactUs from "./common/ContactUs"

export default function AppContent() {
  
  return (
    <Routes>
    <Route path="/" element={<Login />} />
    <Route path="/role-selection" element={<RoleSelection />} />
    <Route path="/register/dental" element={<DentalClinicForm />} />
    <Route path="/register/radiologist" element={<RadiologistForm />} />
    <Route path="/forgot-password" element={<ForgotPassword />} />
    <Route path="/reset-password" element={<ResetPassword />} />
    <Route path="/terms-of-service" element={<TermsOfService />} />
    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
    <Route path="/contact-us" element={<ContactUs />} />
    

    <Route
      path="/dashboard/admin/*"
      element={
        <ProtectedRoute allowedRoles={["admin"]}>
          <AdminDashboard />
        </ProtectedRoute>
      }
    />
    <Route
      path="/dashboard/radiologist/*"
      element={
        <ProtectedRoute allowedRoles={["radiologist"]}>
          <RadiologistDashboard />
        </ProtectedRoute>
      }
    />
    <Route
      path="/dashboard/user/*"
      element={
        <ProtectedRoute allowedRoles={["user"]}>
          <UserDashboard />
        </ProtectedRoute>
      }
    />
    <Route
      path="*"
      element={
        <ProtectedRoute allowedRoles={["admin", "radiologist", "user"]}>
          {({ user }) => <Navigate to={`/dashboard/${user.role}`} replace />}
        </ProtectedRoute>
      }
    />
  </Routes>
  )
}

