// /**
//  * Notification Debug Utility
//  *
//  * This utility provides functions to help debug notification issues.
//  * It can be used in the browser console to inspect and manipulate notification state.
//  */

// // Make these functions available globally
// window.notificationDebug = {
//     /**
//      * Get all viewed notifications for the current user
//      */
//     getViewedNotifications: () => {
//       const userRole = localStorage.getItem("user_role")
//       if (!userRole) {
//         console.error("No user role found in localStorage")
//         return []
//       }
  
//       try {
//         const viewedNotifications = JSON.parse(localStorage.getItem(`${userRole}_viewed_notifications`) || "[]")
//         console.log(`Viewed notifications for ${userRole}:`, viewedNotifications)
//         return viewedNotifications
//       } catch (error) {
//         console.error("Error getting viewed notifications:", error)
//         return []
//       }
//     },
  
//     /**
//      * Clear all viewed notifications for the current user
//      */
//     clearViewedNotifications: () => {
//       const userRole = localStorage.getItem("user_role")
//       if (!userRole) {
//         console.error("No user role found in localStorage")
//         return
//       }
  
//       localStorage.setItem(`${userRole}_viewed_notifications`, JSON.stringify([]))
//       console.log(`Cleared viewed notifications for ${userRole}`)
//     },
  
//     /**
//      * Add a notification ID to the viewed notifications
//      */
//     markAsViewed: (notificationId) => {
//       const userRole = localStorage.getItem("user_role")
//       if (!userRole) {
//         console.error("No user role found in localStorage")
//         return
//       }
  
//       try {
//         const viewedNotifications = JSON.parse(localStorage.getItem(`${userRole}_viewed_notifications`) || "[]")
//         if (!viewedNotifications.includes(notificationId)) {
//           viewedNotifications.push(notificationId)
//           localStorage.setItem(`${userRole}_viewed_notifications`, JSON.stringify(viewedNotifications))
//           console.log(`Marked notification ${notificationId} as viewed for ${userRole}`)
//         } else {
//           console.log(`Notification ${notificationId} is already viewed for ${userRole}`)
//         }
//       } catch (error) {
//         console.error("Error marking notification as viewed:", error)
//       }
//     },
  
//     /**
//      * Remove a notification ID from the viewed notifications
//      */
//     markAsUnviewed: (notificationId) => {
//       const userRole = localStorage.getItem("user_role")
//       if (!userRole) {
//         console.error("No user role found in localStorage")
//         return
//       }
  
//       try {
//         const viewedNotifications = JSON.parse(localStorage.getItem(`${userRole}_viewed_notifications`) || "[]")
//         const index = viewedNotifications.indexOf(notificationId)
//         if (index !== -1) {
//           viewedNotifications.splice(index, 1)
//           localStorage.setItem(`${userRole}_viewed_notifications`, JSON.stringify(viewedNotifications))
//           console.log(`Marked notification ${notificationId} as unviewed for ${userRole}`)
//         } else {
//           console.log(`Notification ${notificationId} is already unviewed for ${userRole}`)
//         }
//       } catch (error) {
//         console.error("Error marking notification as unviewed:", error)
//       }
//     },
//   }
  
//   // Log a message to indicate that the debug utility is available
//   console.log("Notification debug utility loaded. Use window.notificationDebug to access debug functions.")
  /**
//  * Notification Debug Utility
//  *
//  * This utility provides functions to help debug notification issues.
//  * It can be used in the browser console to inspect and manipulate notification state.
//  */

// // Make these functions available globally
// window.notificationDebug = {
//   /**
//    * Get all viewed notifications for the current user
//    */
//   getViewedNotifications: () => {
//     const userRole = localStorage.getItem("user_role")
//     if (!userRole) {
//       console.error("No user role found in localStorage")
//       return []
//     }

//     try {
//       const viewedNotifications = JSON.parse(localStorage.getItem(`${userRole}_viewed_notifications`) || "[]")
//       console.log(`Viewed notifications for ${userRole}:`, viewedNotifications)
//       return viewedNotifications
//     } catch (error) {
//       console.error("Error getting viewed notifications:", error)
//       return []
//     }
//   },

//   /**
//    * Clear all viewed notifications for the current user
//    */
//   clearViewedNotifications: () => {
//     const userRole = localStorage.getItem("user_role")
//     if (!userRole) {
//       console.error("No user role found in localStorage")
//       return
//     }

//     localStorage.setItem(`${userRole}_viewed_notifications`, JSON.stringify([]))
//     console.log(`Cleared viewed notifications for ${userRole}`)
//   },

//   /**
//    * Add a notification ID to the viewed notifications
//    */
//   markAsViewed: (notificationId) => {
//     const userRole = localStorage.getItem("user_role")
//     if (!userRole) {
//       console.error("No user role found in localStorage")
//       return
//     }

//     try {
//       const viewedNotifications = JSON.parse(localStorage.getItem(`${userRole}_viewed_notifications`) || "[]")
//       if (!viewedNotifications.includes(notificationId)) {
//         viewedNotifications.push(notificationId)
//         localStorage.setItem(`${userRole}_viewed_notifications`, JSON.stringify(viewedNotifications))
//         console.log(`Marked notification ${notificationId} as viewed for ${userRole}`)
//       } else {
//         console.log(`Notification ${notificationId} is already viewed for ${userRole}`)
//       }
//     } catch (error) {
//       console.error("Error marking notification as viewed:", error)
//     }
//   },

//   /**
//    * Remove a notification ID from the viewed notifications
//    */
//   markAsUnviewed: (notificationId) => {
//     const userRole = localStorage.getItem("user_role")
//     if (!userRole) {
//       console.error("No user role found in localStorage")
//       return
//     }

//     try {
//       const viewedNotifications = JSON.parse(localStorage.getItem(`${userRole}_viewed_notifications`) || "[]")
//       const index = viewedNotifications.indexOf(notificationId)
//       if (index !== -1) {
//         viewedNotifications.splice(index, 1)
//         localStorage.setItem(`${userRole}_viewed_notifications`, JSON.stringify(viewedNotifications))
//         console.log(`Marked notification ${notificationId} as unviewed for ${userRole}`)
//       } else {
//         console.log(`Notification ${notificationId} is already unviewed for ${userRole}`)
//       }
//     } catch (error) {
//       console.error("Error marking notification as unviewed:", error)
//     }
//   },

//   // Add a function to check localStorage directly
//   checkLocalStorage: () => {
//     const userRole = localStorage.getItem("user_role")
//     if (!userRole) {
//       console.error("No user role found in localStorage")
//       return
//     }

//     const storageKey = `${userRole}_viewed_notifications`
//     const rawData = localStorage.getItem(storageKey)
//     console.log(`Raw localStorage data for ${storageKey}:`, rawData)

//     try {
//       const parsedData = JSON.parse(rawData || "[]")
//       console.log(`Parsed localStorage data for ${storageKey}:`, parsedData)
//       return parsedData
//     } catch (error) {
//       console.error("Error parsing localStorage data:", error)
//       return []
//     }
//   },

//   // Add a function to reset all notification data
//   resetAllNotificationData: () => {
//     const userRole = localStorage.getItem("user_role")
//     if (!userRole) {
//       console.error("No user role found in localStorage")
//       return
//     }

//     localStorage.removeItem(`${userRole}_viewed_notifications`)
//     console.log(`Reset all notification data for ${userRole}`)

//     // Force refresh the page to reload all data
//     window.location.reload()
//   },
// }

// // Log a message to indicate that the debug utility is available
// console.log("Notification debug utility loaded. Use window.notificationDebug to access debug functions.")
/**
 * Notification Debug Utility
 *
 * This utility provides functions to help debug notification issues.
 * It can be used in the browser console to inspect and manipulate notification state.
 */

// Make these functions available globally
window.notificationDebug = {
  /**
   * Get all viewed notifications for the current user
   */
  getViewedNotifications: () => {
    const userRole = localStorage.getItem("user_role")
    if (!userRole) {
      console.error("No user role found in localStorage")
      return []
    }

    try {
      const viewedNotifications = JSON.parse(localStorage.getItem(`${userRole}_viewed_notifications`) || "[]")
      console.log(`Viewed notifications for ${userRole}:`, viewedNotifications)
      return viewedNotifications
    } catch (error) {
      console.error("Error getting viewed notifications:", error)
      return []
    }
  },

  /**
   * Get all cleared notifications for the current user
   */
  getClearedNotifications: () => {
    const userRole = localStorage.getItem("user_role")
    if (!userRole) {
      console.error("No user role found in localStorage")
      return []
    }

    try {
      const clearedNotifications = JSON.parse(localStorage.getItem(`${userRole}_cleared_notifications`) || "[]")
      console.log(`Cleared notifications for ${userRole}:`, clearedNotifications)
      return clearedNotifications
    } catch (error) {
      console.error("Error getting cleared notifications:", error)
      return []
    }
  },

  /**
   * Clear all viewed notifications for the current user
   */
  clearViewedNotifications: () => {
    const userRole = localStorage.getItem("user_role")
    if (!userRole) {
      console.error("No user role found in localStorage")
      return
    }

    localStorage.setItem(`${userRole}_viewed_notifications`, JSON.stringify([]))
    console.log(`Cleared viewed notifications for ${userRole}`)
  },

  /**
   * Clear all cleared notifications for the current user
   */
  clearClearedNotifications: () => {
    const userRole = localStorage.getItem("user_role")
    if (!userRole) {
      console.error("No user role found in localStorage")
      return
    }

    localStorage.setItem(`${userRole}_cleared_notifications`, JSON.stringify([]))
    console.log(`Reset cleared notifications for ${userRole}`)
  },

  /**
   * Add a notification ID to the viewed notifications
   */
  markAsViewed: (notificationId) => {
    const userRole = localStorage.getItem("user_role")
    if (!userRole) {
      console.error("No user role found in localStorage")
      return
    }

    try {
      const viewedNotifications = JSON.parse(localStorage.getItem(`${userRole}_viewed_notifications`) || "[]")
      if (!viewedNotifications.includes(notificationId)) {
        viewedNotifications.push(notificationId)
        localStorage.setItem(`${userRole}_viewed_notifications`, JSON.stringify(viewedNotifications))
        console.log(`Marked notification ${notificationId} as viewed for ${userRole}`)
      } else {
        console.log(`Notification ${notificationId} is already viewed for ${userRole}`)
      }
    } catch (error) {
      console.error("Error marking notification as viewed:", error)
    }
  },

  /**
   * Add a notification ID to the cleared notifications
   */
  markAsCleared: (notificationId) => {
    const userRole = localStorage.getItem("user_role")
    if (!userRole) {
      console.error("No user role found in localStorage")
      return
    }

    try {
      const clearedNotifications = JSON.parse(localStorage.getItem(`${userRole}_cleared_notifications`) || "[]")
      if (!clearedNotifications.includes(notificationId)) {
        clearedNotifications.push(notificationId)
        localStorage.setItem(`${userRole}_cleared_notifications`, JSON.stringify(clearedNotifications))
        console.log(`Marked notification ${notificationId} as cleared for ${userRole}`)
      } else {
        console.log(`Notification ${notificationId} is already cleared for ${userRole}`)
      }
    } catch (error) {
      console.error("Error marking notification as cleared:", error)
    }
  },

  /**
   * Remove a notification ID from the viewed notifications
   */
  markAsUnviewed: (notificationId) => {
    const userRole = localStorage.getItem("user_role")
    if (!userRole) {
      console.error("No user role found in localStorage")
      return
    }

    try {
      const viewedNotifications = JSON.parse(localStorage.getItem(`${userRole}_viewed_notifications`) || "[]")
      const index = viewedNotifications.indexOf(notificationId)
      if (index !== -1) {
        viewedNotifications.splice(index, 1)
        localStorage.setItem(`${userRole}_viewed_notifications`, JSON.stringify(viewedNotifications))
        console.log(`Marked notification ${notificationId} as unviewed for ${userRole}`)
      } else {
        console.log(`Notification ${notificationId} is already unviewed for ${userRole}`)
      }
    } catch (error) {
      console.error("Error marking notification as unviewed:", error)
    }
  },

  /**
   * Remove a notification ID from the cleared notifications
   */
  markAsUncleared: (notificationId) => {
    const userRole = localStorage.getItem("user_role")
    if (!userRole) {
      console.error("No user role found in localStorage")
      return
    }

    try {
      const clearedNotifications = JSON.parse(localStorage.getItem(`${userRole}_cleared_notifications`) || "[]")
      const index = clearedNotifications.indexOf(notificationId)
      if (index !== -1) {
        clearedNotifications.splice(index, 1)
        localStorage.setItem(`${userRole}_cleared_notifications`, JSON.stringify(clearedNotifications))
        console.log(`Marked notification ${notificationId} as uncleared for ${userRole}`)
      } else {
        console.log(`Notification ${notificationId} is already uncleared for ${userRole}`)
      }
    } catch (error) {
      console.error("Error marking notification as uncleared:", error)
    }
  },

  // Add a function to check localStorage directly
  checkLocalStorage: () => {
    const userRole = localStorage.getItem("user_role")
    if (!userRole) {
      console.error("No user role found in localStorage")
      return
    }

    const viewedStorageKey = `${userRole}_viewed_notifications`
    const clearedStorageKey = `${userRole}_cleared_notifications`

    const viewedRawData = localStorage.getItem(viewedStorageKey)
    const clearedRawData = localStorage.getItem(clearedStorageKey)

    console.log(`Raw localStorage data for ${viewedStorageKey}:`, viewedRawData)
    console.log(`Raw localStorage data for ${clearedStorageKey}:`, clearedRawData)

    try {
      const viewedParsedData = JSON.parse(viewedRawData || "[]")
      const clearedParsedData = JSON.parse(clearedRawData || "[]")

      console.log(`Parsed localStorage data for ${viewedStorageKey}:`, viewedParsedData)
      console.log(`Parsed localStorage data for ${clearedStorageKey}:`, clearedParsedData)

      return {
        viewed: viewedParsedData,
        cleared: clearedParsedData,
      }
    } catch (error) {
      console.error("Error parsing localStorage data:", error)
      return {
        viewed: [],
        cleared: [],
      }
    }
  },

  // Add a function to reset all notification data
  resetAllNotificationData: () => {
    const userRole = localStorage.getItem("user_role")
    if (!userRole) {
      console.error("No user role found in localStorage")
      return
    }

    localStorage.removeItem(`${userRole}_viewed_notifications`)
    localStorage.removeItem(`${userRole}_cleared_notifications`)
    console.log(`Reset all notification data for ${userRole}`)

    // Force refresh the page to reload all data
    window.location.reload()
  },
}

// Log a message to indicate that the debug utility is available
console.log("Notification debug utility loaded. Use window.notificationDebug to access debug functions.")
