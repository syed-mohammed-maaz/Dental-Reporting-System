import React, { createContext, useState, useContext, useEffect } from "react"
import { logout as apiLogout } from "../utils/api"

// Create a context for authentication
const AuthContext = createContext()

// AuthProvider component to wrap the app and provide authentication context
export const AuthProvider = ({ children }) => {
  // State to store the current user, initialized from localStorage if available
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user")
    return storedUser ? JSON.parse(storedUser) : null
  })
  // State to track loading status
  const [isLoading, setIsLoading] = useState(false)

  // Effect to update localStorage when user state changes
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user))
    } else {
      localStorage.removeItem("user")
    }
  }, [user])

  // Function to handle user login
  const login = (userData) => {
    setUser(userData)
    setIsLoading(false)
    return userData
  }

  // Function to handle user logout
  const logout = async (navigateCallback) => {
    try {
      setIsLoading(true)
      const response = await apiLogout()
      console.log(response)
      if (response.success) {
        setUser(null)
        localStorage.removeItem("user")
        if (navigateCallback) {
          navigateCallback("/")
        }
      } else {
        throw new Error("Logout failed")
      }
    } catch (error) {
      console.error("Error logging out:", error)
    } finally {
      setIsLoading(false)
    }
  }

  // Create the context value object
  const value = {
    user,
    login,
    logout,
    isLoading,
    setIsLoading,
  }

  // Provide the authentication context to child components
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// Custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

