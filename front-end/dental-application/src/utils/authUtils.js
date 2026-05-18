/**
 * Auth Utilities
 *
 * This file contains utility functions for authentication.
 */

/**
 * Set the user role in localStorage after successful login
 * This is crucial for the notification system to work correctly
 *
 * @param {string} role - The user's role (admin, radiologist, user)
 */
export const setUserRoleInStorage = (role) => {
    if (!role) {
      console.error("No role provided to setUserRoleInStorage")
      return
    }
  
    console.log(`Setting user_role in localStorage to ${role}`)
    localStorage.setItem("user_role", role)
  
    // Initialize notification storage if needed
    const viewedStorageKey = `${role}_viewed_notifications`
    const clearedStorageKey = `${role}_cleared_notifications`
  
    if (!localStorage.getItem(viewedStorageKey)) {
      localStorage.setItem(viewedStorageKey, JSON.stringify([]))
    }
  
    if (!localStorage.getItem(clearedStorageKey)) {
      localStorage.setItem(clearedStorageKey, JSON.stringify([]))
    }
  }
  
  /**
   * Clear user data from localStorage on logout
   */
  export const clearUserDataOnLogout = () => {
    const userRole = localStorage.getItem("user_role")
  
    // Don't remove notification data, just the user_role
    // This allows the notification data to persist across sessions
    localStorage.removeItem("user_role")
  
    console.log("Cleared user_role from localStorage")
  }
  