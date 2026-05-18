/**
 * Notification Badge Utilities
 *
 * This file contains utility functions for updating the notification badge in the UI.
 */

import { getNotifications } from "./api"

/**
 * Update the notification badge count in the UI
 * This is called when the user navigates to pages that should show the current notification count
 */
export const updateNotificationBadge = async () => {
  try {
    // Find the notification badge element
    const notificationBadge = document.getElementById("notification-badge")
    if (!notificationBadge) return

    // Fetch notifications from the API
    const response = await getNotifications()

    if (response.success && response.data) {
      // Count unread notifications
      const unreadCount = response.data.filter((n) => n.notificationStatus !== "READ").length

      // Update badge
      if (unreadCount > 0) {
        notificationBadge.textContent = unreadCount.toString()
        notificationBadge.style.display = "inline-block"
      } else {
        notificationBadge.style.display = "none"
      }
    }
  } catch (error) {
    console.error("Error updating notification badge:", error)
  }
}

// Make this function available globally for other components to call
window.updateNotificationBadge = updateNotificationBadge
