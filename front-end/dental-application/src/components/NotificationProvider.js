
// "use client"

// import { useEffect, useState, useCallback } from "react"
// import { NotificationContext } from "./dashboards/sections/Notifications"
// import { useAuth } from "../contexts/AuthContext"

// /**
//  * NotificationProvider Component
//  *
//  * This component manages notifications across the application for all user roles.
//  * It provides a centralized state management for notifications.
//  *
//  * IMPORTANT: This provider uses localStorage as the SINGLE SOURCE OF TRUTH for viewed notifications.
//  * The state is only used as a cache to avoid reading from localStorage on every render.
//  */
// export const NotificationProvider = ({ children }) => {
//   const { user } = useAuth()
//   // State to track viewed notifications - this is just a cache of localStorage
//   const [viewedNotifications, setViewedNotifications] = useState([])

//   /**
//    * Load viewed notifications from localStorage
//    * This is called on mount and whenever the user changes
//    */
//   const loadViewedNotifications = useCallback(() => {
//     if (!user) return []

//     try {
//       // Get viewed notifications from localStorage
//       const storedNotifications = JSON.parse(localStorage.getItem(`${user.role}_viewed_notifications`) || "[]")
//       console.log("PROVIDER: Loaded viewed notifications from localStorage:", storedNotifications)
//       setViewedNotifications(storedNotifications)
//       return storedNotifications
//     } catch (error) {
//       console.error("PROVIDER: Error loading viewed notifications:", error)
//       // Reset if there's an error
//       localStorage.setItem(`${user.role}_viewed_notifications`, JSON.stringify([]))
//       setViewedNotifications([])
//       return []
//     }
//   }, [user])

//   // Load viewed notifications from localStorage on component mount or when user changes
//   useEffect(() => {
//     if (user) {
//       loadViewedNotifications()
//     }
//   }, [user, loadViewedNotifications])

//   /**
//    * Get viewed notifications
//    * IMPORTANT: This ALWAYS reads directly from localStorage to ensure we have the latest data
//    * This is crucial for maintaining consistency across page navigations
//    */
//   const getViewedNotifications = useCallback(() => {
//     if (!user) return []

//     try {
//       // ALWAYS read directly from localStorage to ensure we have the latest data
//       const storedNotifications = JSON.parse(localStorage.getItem(`${user.role}_viewed_notifications`) || "[]")
//       console.log("PROVIDER: Getting viewed notifications from localStorage:", storedNotifications)
//       return storedNotifications
//     } catch (error) {
//       console.error("PROVIDER: Error getting viewed notifications:", error)
//       return []
//     }
//   }, [user])

//   /**
//    * Mark a notification as viewed
//    * @param {string} notificationId - The ID of the notification to mark as viewed
//    */
//   const markNotificationAsViewed = useCallback(
//     (notificationId) => {
//       if (!user) return

//       try {
//         // Get current viewed notifications directly from localStorage
//         const currentViewedNotifications = getViewedNotifications()

//         // Check if this notification is already marked as viewed
//         if (!currentViewedNotifications.includes(notificationId)) {
//           // Add this notification to the viewed list
//           const updatedViewedNotifications = [...currentViewedNotifications, notificationId]

//           // Update localStorage first - this is the source of truth
//           localStorage.setItem(`${user.role}_viewed_notifications`, JSON.stringify(updatedViewedNotifications))

//           // Then update state to match
//           setViewedNotifications(updatedViewedNotifications)

//           console.log(`PROVIDER: Marked notification ${notificationId} as viewed`, updatedViewedNotifications)
//         }
//       } catch (error) {
//         console.error("PROVIDER: Error marking notification as viewed:", error)
//       }
//     },
//     [user, getViewedNotifications],
//   )

//   /**
//    * Clear all read notifications
//    */
//   const clearAllNotifications = useCallback(() => {
//     if (!user) return

//     try {
//       // Clear localStorage first - this is the source of truth
//       localStorage.setItem(`${user.role}_viewed_notifications`, JSON.stringify([]))

//       // Then update state to match
//       setViewedNotifications([])

//       console.log("PROVIDER: Cleared all read notifications")
//     } catch (error) {
//       console.error("PROVIDER: Error clearing notifications:", error)
//     }
//   }, [user])

//   /**
//    * Refresh notifications
//    * This is just a placeholder function that components can call
//    */
//   const refreshNotifications = useCallback(() => {
//     console.log("PROVIDER: Refresh notifications requested")
//     // Update notification badge count in the UI if the function exists
//     if (window.updateNotificationCount) {
//       window.updateNotificationCount()
//     }
//   }, [])

//   // Make refreshNotifications available globally for other components to call
//   useEffect(() => {
//     if (!user) return

//     window.refreshNotifications = refreshNotifications

//     // Clean up the global function when component unmounts
//     return () => {
//       delete window.refreshNotifications
//     }
//   }, [user, refreshNotifications])

//   // Create a memoized context value to prevent unnecessary re-renders
//   const contextValue = {
//     markNotificationAsViewed,
//     refreshNotifications,
//     clearAllNotifications,
//     getViewedNotifications,
//   }

//   return <NotificationContext.Provider value={contextValue}>{children}</NotificationContext.Provider>
// }
// "use client"

// import { useEffect, useState, useCallback } from "react"
// import { NotificationContext } from "./dashboards/sections/Notifications"
// import { useAuth } from "../contexts/AuthContext"

// /**
//  * NotificationProvider Component
//  *
//  * This component manages notifications across the application for all user roles.
//  * It provides a centralized state management for notifications.
//  *
//  * IMPORTANT: This provider uses localStorage as the SINGLE SOURCE OF TRUTH for viewed notifications.
//  * The state is only used as a cache to avoid reading from localStorage on every render.
//  */
// export const NotificationProvider = ({ children }) => {
//   const { user } = useAuth()
//   // State to track viewed notifications - this is just a cache of localStorage
//   const [viewedNotifications, setViewedNotifications] = useState([])

//   // Helper function to get the storage key
//   const getStorageKey = useCallback(() => {
//     if (!user || !user.role) {
//       console.error("PROVIDER: No user role available for storage key")
//       return null
//     }
//     return `${user.role}_viewed_notifications`
//   }, [user])

//   /**
//    * Direct localStorage inspection - this is a debugging function
//    * that directly checks what's in localStorage
//    */
//   const inspectLocalStorage = useCallback(() => {
//     try {
//       // Check all localStorage keys
//       console.log("PROVIDER: All localStorage keys:", Object.keys(localStorage))

//       // Check user role in localStorage
//       const userRole = localStorage.getItem("user_role")
//       console.log("PROVIDER: user_role in localStorage:", userRole)

//       // Check if user object is available
//       console.log("PROVIDER: Current user:", user)

//       // If we have a user role, check the viewed notifications
//       if (user && user.role) {
//         const storageKey = `${user.role}_viewed_notifications`
//         const rawData = localStorage.getItem(storageKey)
//         console.log(`PROVIDER: Raw localStorage data for ${storageKey}:`, rawData)

//         try {
//           const parsedData = JSON.parse(rawData || "[]")
//           console.log(`PROVIDER: Parsed localStorage data for ${storageKey}:`, parsedData)
//         } catch (e) {
//           console.error(`PROVIDER: Error parsing localStorage data for ${storageKey}:`, e)
//         }
//       }
//     } catch (error) {
//       console.error("PROVIDER: Error inspecting localStorage:", error)
//     }
//   }, [user])

//   /**
//    * Load viewed notifications from localStorage
//    * This is called on mount and whenever the user changes
//    */
//   const loadViewedNotifications = useCallback(() => {
//     const storageKey = getStorageKey()
//     if (!storageKey) return []

//     try {
//       // First, inspect localStorage for debugging
//       inspectLocalStorage()

//       // Get viewed notifications from localStorage
//       console.log(`PROVIDER: Loading viewed notifications from key: ${storageKey}`)
//       const rawData = localStorage.getItem(storageKey)
//       console.log(`PROVIDER: Raw localStorage data: ${rawData}`)

//       // Try to parse the data
//       let storedNotifications = []
//       try {
//         storedNotifications = JSON.parse(rawData || "[]")
//       } catch (e) {
//         console.error("PROVIDER: Error parsing localStorage data:", e)
//         // Reset if there's an error
//         localStorage.setItem(storageKey, JSON.stringify([]))
//       }

//       console.log("PROVIDER: Loaded viewed notifications from localStorage:", storedNotifications)
//       setViewedNotifications(storedNotifications)

//       // Ensure user_role is set in localStorage
//       localStorage.setItem("user_role", user.role)

//       return storedNotifications
//     } catch (error) {
//       console.error("PROVIDER: Error loading viewed notifications:", error)
//       // Reset if there's an error
//       if (storageKey) {
//         localStorage.setItem(storageKey, JSON.stringify([]))
//       }
//       setViewedNotifications([])
//       return []
//     }
//   }, [user, getStorageKey, inspectLocalStorage])

//   // Load viewed notifications from localStorage on component mount or when user changes
//   useEffect(() => {
//     if (user && user.role) {
//       console.log(`PROVIDER: User role changed to ${user.role}, loading notifications`)
//       loadViewedNotifications()

//       // Set user_role in localStorage
//       localStorage.setItem("user_role", user.role)
//     }
//   }, [user, loadViewedNotifications])

//   /**
//    * Get viewed notifications
//    * IMPORTANT: This ALWAYS reads directly from localStorage to ensure we have the latest data
//    * This is crucial for maintaining consistency across page navigations
//    */
//   const getViewedNotifications = useCallback(() => {
//     const storageKey = getStorageKey()
//     if (!storageKey) return []

//     try {
//       // ALWAYS read directly from localStorage to ensure we have the latest data
//       console.log(`PROVIDER: Getting viewed notifications from key: ${storageKey}`)
//       const rawData = localStorage.getItem(storageKey)
//       console.log(`PROVIDER: Raw localStorage data: ${rawData}`)

//       // Try to parse the data
//       let storedNotifications = []
//       try {
//         storedNotifications = JSON.parse(rawData || "[]")
//       } catch (e) {
//         console.error("PROVIDER: Error parsing localStorage data:", e)
//         // Reset if there's an error
//         localStorage.setItem(storageKey, JSON.stringify([]))
//       }

//       console.log("PROVIDER: Getting viewed notifications from localStorage:", storedNotifications)

//       // Also ensure user_role is set in localStorage for other components
//       localStorage.setItem("user_role", user.role)

//       return storedNotifications
//     } catch (error) {
//       console.error("PROVIDER: Error getting viewed notifications:", error)
//       return []
//     }
//   }, [user, getStorageKey])

//   /**
//    * Mark a notification as viewed
//    * @param {string} notificationId - The ID of the notification to mark as viewed
//    */
//   const markNotificationAsViewed = useCallback(
//     (notificationId) => {
//       const storageKey = getStorageKey()
//       if (!storageKey) return

//       try {
//         // Get current viewed notifications directly from localStorage
//         console.log(`PROVIDER: Marking notification ${notificationId} as viewed using key: ${storageKey}`)
//         const rawData = localStorage.getItem(storageKey)
//         console.log(`PROVIDER: Raw localStorage data before update: ${rawData}`)

//         // Try to parse the data
//         let currentViewedNotifications = []
//         try {
//           currentViewedNotifications = JSON.parse(rawData || "[]")
//         } catch (e) {
//           console.error("PROVIDER: Error parsing localStorage data:", e)
//           // Reset if there's an error
//           localStorage.setItem(storageKey, JSON.stringify([]))
//         }

//         // Check if this notification is already marked as viewed
//         if (!currentViewedNotifications.includes(notificationId)) {
//           // Add this notification to the viewed list
//           const updatedViewedNotifications = [...currentViewedNotifications, notificationId]

//           // Update localStorage first - this is the source of truth
//           localStorage.setItem(storageKey, JSON.stringify(updatedViewedNotifications))

//           // Verify the update
//           const verifyData = localStorage.getItem(storageKey)
//           console.log(`PROVIDER: Raw localStorage data after update: ${verifyData}`)

//           // Then update state to match
//           setViewedNotifications(updatedViewedNotifications)

//           console.log(`PROVIDER: Marked notification ${notificationId} as viewed`, updatedViewedNotifications)

//           // Force a direct browser localStorage check
//           inspectLocalStorage()
//         }
//       } catch (error) {
//         console.error("PROVIDER: Error marking notification as viewed:", error)
//       }
//     },
//     [user, getStorageKey, inspectLocalStorage],
//   )

//   /**
//    * Clear all read notifications
//    */
//   const clearAllNotifications = useCallback(() => {
//     const storageKey = getStorageKey()
//     if (!storageKey) return

//     try {
//       console.log(`PROVIDER: Clearing all notifications using key: ${storageKey}`)

//       // Clear localStorage first - this is the source of truth
//       localStorage.setItem(storageKey, JSON.stringify([]))

//       // Verify the update
//       const verifyData = localStorage.getItem(storageKey)
//       console.log(`PROVIDER: Raw localStorage data after clearing: ${verifyData}`)

//       // Then update state to match
//       setViewedNotifications([])

//       console.log("PROVIDER: Cleared all read notifications")

//       // Force a direct browser localStorage check
//       inspectLocalStorage()
//     } catch (error) {
//       console.error("PROVIDER: Error clearing notifications:", error)
//     }
//   }, [user, getStorageKey, inspectLocalStorage])

//   /**
//    * Refresh notifications
//    * This is just a placeholder function that components can call
//    */
//   const refreshNotifications = useCallback(() => {
//     console.log("PROVIDER: Refresh notifications requested")
//     // Update notification badge count in the UI if the function exists
//     if (window.updateNotificationCount) {
//       window.updateNotificationCount()
//     }
//   }, [])

//   // Make refreshNotifications available globally for other components to call
//   useEffect(() => {
//     if (!user) return

//     window.refreshNotifications = refreshNotifications

//     // Clean up the global function when component unmounts
//     return () => {
//       delete window.refreshNotifications
//     }
//   }, [user, refreshNotifications])

//   // Create a memoized context value to prevent unnecessary re-renders
//   const contextValue = {
//     markNotificationAsViewed,
//     refreshNotifications,
//     clearAllNotifications,
//     getViewedNotifications,
//     inspectLocalStorage,
//   }

//   return <NotificationContext.Provider value={contextValue}>{children}</NotificationContext.Provider>
// }

"use client"

import { useEffect, useCallback } from "react"
import { NotificationContext } from "./dashboards/sections/Notifications"
import { useAuth } from "../contexts/AuthContext"

/**
 * NotificationProvider Component
 *
 * This component manages notifications across the application for all user roles.
 * It provides a centralized state management for notifications.
 *
 * IMPORTANT: This provider uses localStorage as the SINGLE SOURCE OF TRUTH for viewed and cleared notifications.
 */
export const NotificationProvider = ({ children }) => {
  const { user } = useAuth()

  /**
   * Get the storage key for viewed notifications
   */
  const getViewedStorageKey = useCallback(() => {
    if (!user || !user.role) {
      console.error("PROVIDER: No user role available for storage key")
      return null
    }
    return `${user.role}_viewed_notifications`
  }, [user])

  /**
   * Get the storage key for cleared notifications
   */
  const getClearedStorageKey = useCallback(() => {
    if (!user || !user.role) {
      console.error("PROVIDER: No user role available for storage key")
      return null
    }
    return `${user.role}_cleared_notifications`
  }, [user])

  /**
   * Direct localStorage inspection - this is a debugging function
   * that directly checks what's in localStorage
   */
  const inspectLocalStorage = useCallback(() => {
    try {
      // Check all localStorage keys
      console.log("PROVIDER: All localStorage keys:", Object.keys(localStorage))

      // Check user role in localStorage
      const userRole = localStorage.getItem("user_role")
      console.log("PROVIDER: user_role in localStorage:", userRole)

      // Check if user object is available
      console.log("PROVIDER: Current user:", user)

      // If we have a user role, check the viewed and cleared notifications
      if (user && user.role) {
        const viewedStorageKey = getViewedStorageKey()
        const clearedStorageKey = getClearedStorageKey()

        const viewedRawData = localStorage.getItem(viewedStorageKey)
        const clearedRawData = localStorage.getItem(clearedStorageKey)

        console.log(`PROVIDER: Raw localStorage data for ${viewedStorageKey}:`, viewedRawData)
        console.log(`PROVIDER: Raw localStorage data for ${clearedStorageKey}:`, clearedRawData)

        try {
          const viewedParsedData = JSON.parse(viewedRawData || "[]")
          const clearedParsedData = JSON.parse(clearedRawData || "[]")

          console.log(`PROVIDER: Parsed localStorage data for ${viewedStorageKey}:`, viewedParsedData)
          console.log(`PROVIDER: Parsed localStorage data for ${clearedStorageKey}:`, clearedParsedData)
        } catch (e) {
          console.error(`PROVIDER: Error parsing localStorage data:`, e)
        }
      }
    } catch (error) {
      console.error("PROVIDER: Error inspecting localStorage:", error)
    }
  }, [user, getViewedStorageKey, getClearedStorageKey])

  // Set user_role in localStorage when user changes
  useEffect(() => {
    if (user && user.role) {
      console.log(`PROVIDER: Setting user_role in localStorage to ${user.role}`)
      localStorage.setItem("user_role", user.role)

      // Initialize storage if needed
      const viewedStorageKey = getViewedStorageKey()
      const clearedStorageKey = getClearedStorageKey()

      if (viewedStorageKey && !localStorage.getItem(viewedStorageKey)) {
        localStorage.setItem(viewedStorageKey, JSON.stringify([]))
      }

      if (clearedStorageKey && !localStorage.getItem(clearedStorageKey)) {
        localStorage.setItem(clearedStorageKey, JSON.stringify([]))
      }
    }
  }, [user, getViewedStorageKey, getClearedStorageKey])

  /**
   * Get viewed notifications
   * IMPORTANT: This ALWAYS reads directly from localStorage to ensure we have the latest data
   */
  const getViewedNotifications = useCallback(() => {
    const storageKey = getViewedStorageKey()
    if (!storageKey) return []

    try {
      // ALWAYS read directly from localStorage to ensure we have the latest data
      const rawData = localStorage.getItem(storageKey)

      // Try to parse the data
      let storedNotifications = []
      try {
        storedNotifications = JSON.parse(rawData || "[]")
      } catch (e) {
        console.error("PROVIDER: Error parsing localStorage data:", e)
        // Reset if there's an error
        localStorage.setItem(storageKey, JSON.stringify([]))
      }

      return storedNotifications
    } catch (error) {
      console.error("PROVIDER: Error getting viewed notifications:", error)
      return []
    }
  }, [getViewedStorageKey])

  /**
   * Get cleared notifications
   * IMPORTANT: This ALWAYS reads directly from localStorage to ensure we have the latest data
   */
  const getClearedNotifications = useCallback(() => {
    const storageKey = getClearedStorageKey()
    if (!storageKey) return []

    try {
      // ALWAYS read directly from localStorage to ensure we have the latest data
      const rawData = localStorage.getItem(storageKey)

      // Try to parse the data
      let storedNotifications = []
      try {
        storedNotifications = JSON.parse(rawData || "[]")
      } catch (e) {
        console.error("PROVIDER: Error parsing localStorage data:", e)
        // Reset if there's an error
        localStorage.setItem(storageKey, JSON.stringify([]))
      }

      return storedNotifications
    } catch (error) {
      console.error("PROVIDER: Error getting cleared notifications:", error)
      return []
    }
  }, [getClearedStorageKey])

  /**
   * Mark a notification as viewed
   * @param {string} notificationId - The ID of the notification to mark as viewed
   */
  const markNotificationAsViewed = useCallback(
    (notificationId) => {
      const storageKey = getViewedStorageKey()
      if (!storageKey) return

      try {
        // Get current viewed notifications directly from localStorage
        const rawData = localStorage.getItem(storageKey)

        // Try to parse the data
        let currentViewedNotifications = []
        try {
          currentViewedNotifications = JSON.parse(rawData || "[]")
        } catch (e) {
          console.error("PROVIDER: Error parsing localStorage data:", e)
          // Reset if there's an error
          localStorage.setItem(storageKey, JSON.stringify([]))
        }

        // Check if this notification is already marked as viewed
        if (!currentViewedNotifications.includes(notificationId)) {
          // Add this notification to the viewed list
          const updatedViewedNotifications = [...currentViewedNotifications, notificationId]

          // Update localStorage
          localStorage.setItem(storageKey, JSON.stringify(updatedViewedNotifications))
          console.log(`PROVIDER: Marked notification ${notificationId} as viewed`, updatedViewedNotifications)
        }
      } catch (error) {
        console.error("PROVIDER: Error marking notification as viewed:", error)
      }
    },
    [getViewedStorageKey],
  )

  /**
   * Clear a specific notification
   * @param {string} notificationId - The ID of the notification to clear
   */
  const clearNotification = useCallback(
    (notificationId) => {
      const storageKey = getClearedStorageKey()
      if (!storageKey) return

      try {
        // Get current cleared notifications directly from localStorage
        const rawData = localStorage.getItem(storageKey)

        // Try to parse the data
        let currentClearedNotifications = []
        try {
          currentClearedNotifications = JSON.parse(rawData || "[]")
        } catch (e) {
          console.error("PROVIDER: Error parsing localStorage data:", e)
          // Reset if there's an error
          localStorage.setItem(storageKey, JSON.stringify([]))
        }

        // Check if this notification is already cleared
        if (!currentClearedNotifications.includes(notificationId)) {
          // Add this notification to the cleared list
          const updatedClearedNotifications = [...currentClearedNotifications, notificationId]

          // Update localStorage
          localStorage.setItem(storageKey, JSON.stringify(updatedClearedNotifications))
          console.log(`PROVIDER: Cleared notification ${notificationId}`, updatedClearedNotifications)
        }
      } catch (error) {
        console.error("PROVIDER: Error clearing notification:", error)
      }
    },
    [getClearedStorageKey],
  )

  /**
   * Clear all read notifications
   */
  const clearAllNotifications = useCallback(() => {
    const viewedStorageKey = getViewedStorageKey()
    const clearedStorageKey = getClearedStorageKey()

    if (!viewedStorageKey || !clearedStorageKey) return

    try {
      // Get all viewed notifications
      const viewedNotifications = getViewedNotifications()

      // Get all cleared notifications
      const clearedNotifications = getClearedNotifications()

      // Add all viewed notifications to the cleared list
      const allClearedNotifications = [...new Set([...clearedNotifications, ...viewedNotifications])]

      // Update localStorage for cleared notifications
      localStorage.setItem(clearedStorageKey, JSON.stringify(allClearedNotifications))
      console.log("PROVIDER: Cleared all read notifications")
    } catch (error) {
      console.error("PROVIDER: Error clearing all notifications:", error)
    }
  }, [getViewedStorageKey, getClearedStorageKey, getViewedNotifications, getClearedNotifications])

  /**
   * Refresh notifications
   * This is just a placeholder function that components can call
   */
  const refreshNotifications = useCallback(() => {
    console.log("PROVIDER: Refresh notifications requested")
    // Update notification badge count in the UI if the function exists
    if (window.updateNotificationCount) {
      window.updateNotificationCount()
    }
  }, [])

  // Make refreshNotifications available globally for other components to call
  useEffect(() => {
    if (!user) return

    window.refreshNotifications = refreshNotifications

    // Clean up the global function when component unmounts
    return () => {
      delete window.refreshNotifications
    }
  }, [user, refreshNotifications])

  // Create a memoized context value to prevent unnecessary re-renders
  const contextValue = {
    markNotificationAsViewed,
    clearNotification,
    clearAllNotifications,
    getViewedNotifications,
    getClearedNotifications,
    refreshNotifications,
    inspectLocalStorage,
  }

  return <NotificationContext.Provider value={contextValue}>{children}</NotificationContext.Provider>
}

export default NotificationProvider


