// /**
//  * Notifications Utility
//  *
//  * This utility provides functions to manage notifications across the application.
//  * It handles storing, retrieving, and updating notification states.
//  */

// /**
//  * Get unread notifications count for the current user role
//  * This is used for displaying the notification badge in the UI
//  *
//  * @param {string} userRole - The role of the current user
//  * @returns {number} - The count of unread notifications
//  */
// export const getUnreadNotificationsCount = (userRole) => {
//   if (!userRole) return 0

//   try {
//     // IMPORTANT: Always read directly from localStorage to ensure we have the latest data
//     const viewedNotifications = JSON.parse(localStorage.getItem(`${userRole}_viewed_notifications`) || "[]")

//     // For the badge count, we use a simplified approach
//     // In a real app, we would make an API call to get the actual count
//     // For now, we'll just use a placeholder value if there are viewed notifications
//     return viewedNotifications.length > 0 ? 0 : 5
//   } catch (error) {
//     console.error("Error getting unread notifications count:", error)
//     return 0
//   }
// }

// /**
//  * Update the notification count in the UI
//  * This is called by multiple components to update the notification badge
//  */
// export const updateNotificationCount = () => {
//   // Find the notification badge element
//   const notificationBadge = document.getElementById("notification-badge")
//   if (!notificationBadge) return

//   // Get the user role from localStorage
//   const userRole = localStorage.getItem("user_role")
//   if (!userRole) return

//   // Get unread count
//   const unreadCount = getUnreadNotificationsCount(userRole)

//   // Update badge
//   if (unreadCount > 0) {
//     notificationBadge.textContent = unreadCount.toString()
//     notificationBadge.style.display = "inline-block"
//   } else {
//     notificationBadge.style.display = "none"
//   }
// }

// // Make this function available globally for other components to call
// window.updateNotificationCount = updateNotificationCount

// // Initialize the count when the script loads
// document.addEventListener("DOMContentLoaded", updateNotificationCount)
// /**
//  * Notifications Utility
//  *
//  * This utility provides functions to manage notifications across the application.
//  * It handles storing, retrieving, and updating notification states.
//  */

// /**
//  * Get unread notifications count for the current user role
//  * This is used for displaying the notification badge in the UI
//  *
//  * @param {string} userRole - The role of the current user
//  * @returns {number} - The count of unread notifications
//  */
// export const getUnreadNotificationsCount = (userRole) => {
//   if (!userRole) return 0

//   try {
//     // IMPORTANT: Always read directly from localStorage to ensure we have the latest data
//     const storageKey = `${userRole}_viewed_notifications`
//     console.log(`UTILITY: Getting unread count using key: ${storageKey}`)

//     const rawData = localStorage.getItem(storageKey)
//     console.log(`UTILITY: Raw localStorage data: ${rawData}`)

//     const viewedNotifications = JSON.parse(rawData || "[]")
//     console.log(`UTILITY: Viewed notifications: ${JSON.stringify(viewedNotifications)}`)

//     // For the badge count, we use a simplified approach
//     // In a real app, we would make an API call to get the actual count
//     // For now, we'll just use a placeholder value if there are viewed notifications
//     return viewedNotifications.length > 0 ? 0 : 5
//   } catch (error) {
//     console.error("Error getting unread notifications count:", error)
//     return 0
//   }
// }

// /**
//  * Update the notification count in the UI
//  * This is called by multiple components to update the notification badge
//  */
// export const updateNotificationCount = () => {
//   // Find the notification badge element
//   const notificationBadge = document.getElementById("notification-badge")
//   if (!notificationBadge) return

//   // Get the user role from localStorage
//   const userRole = localStorage.getItem("user_role")
//   if (!userRole) return

//   // Get unread count
//   const unreadCount = getUnreadNotificationsCount(userRole)

//   // Update badge
//   if (unreadCount > 0) {
//     notificationBadge.textContent = unreadCount.toString()
//     notificationBadge.style.display = "inline-block"
//   } else {
//     notificationBadge.style.display = "none"
//   }
// }

// // Make this function available globally for other components to call
// window.updateNotificationCount = updateNotificationCount

// // Initialize the count when the script loads
// document.addEventListener("DOMContentLoaded", updateNotificationCount)
/**
 * Notifications Utility
 *
 * This utility provides functions to manage notifications across the application.
 * It handles storing, retrieving, and updating notification states.
 */

/**
 * Get unread notifications count for the current user role
 * This is used for displaying the notification badge in the UI
 *
 * @param {string} userRole - The role of the current user
 * @returns {number} - The count of unread notifications
 */
export const getUnreadNotificationsCount = (userRole) => {
  if (!userRole) {
    // Try to get the user role from localStorage if not provided
    userRole = localStorage.getItem("user_role")
    if (!userRole) return 0
  }

  try {
    // Get viewed notifications
    const viewedStorageKey = `${userRole}_viewed_notifications`
    const viewedRawData = localStorage.getItem(viewedStorageKey)
    const viewedNotifications = JSON.parse(viewedRawData || "[]")

    // Get cleared notifications
    const clearedStorageKey = `${userRole}_cleared_notifications`
    const clearedRawData = localStorage.getItem(clearedStorageKey)
    const clearedNotifications = JSON.parse(clearedRawData || "[]")

    console.log(`UTILITY: Viewed notifications: ${JSON.stringify(viewedNotifications)}`)
    console.log(`UTILITY: Cleared notifications: ${JSON.stringify(clearedNotifications)}`)

    // For the badge count, we'll use a simplified approach
    // In a real app, we would make an API call to get the actual count
    // For now, we'll just use a placeholder value if there are viewed notifications
    // that haven't been cleared
    const activeViewedCount = viewedNotifications.filter((id) => !clearedNotifications.includes(id)).length
    return activeViewedCount > 0 ? 0 : 5
  } catch (error) {
    console.error("Error getting unread notifications count:", error)
    return 0
  }
}

/**
 * Update the notification count in the UI
 * This is called by multiple components to update the notification badge
 */
export const updateNotificationCount = () => {
  // Find the notification badge element
  const notificationBadge = document.getElementById("notification-badge")
  if (!notificationBadge) return

  // Get the user role from localStorage
  const userRole = localStorage.getItem("user_role")
  if (!userRole) return

  // Get unread count
  const unreadCount = getUnreadNotificationsCount(userRole)

  // Update badge
  if (unreadCount > 0) {
    notificationBadge.textContent = unreadCount.toString()
    notificationBadge.style.display = "inline-block"
  } else {
    notificationBadge.style.display = "none"
  }
}

// Make this function available globally for other components to call
window.updateNotificationCount = updateNotificationCount

// Initialize the count when the script loads
document.addEventListener("DOMContentLoaded", updateNotificationCount)
