
// "use client"

// import React, { useState, useEffect, useContext, useCallback } from "react"
// import { Card, ListGroup, Badge, Button, Spinner, Row, Col, Nav } from "react-bootstrap"
// import { useAuth } from "../../../contexts/AuthContext"
// import { getAllCases, getRadiologistCases, getSubmittedCases } from "../../../utils/api"
// import { Bell, CheckCircle, Clock, FileText, SmileIcon as Tooth, Eye, Trash2, RefreshCw } from "lucide-react"
// import { useNavigate } from "react-router-dom"

// // Create a context with simplified functionality
// export const NotificationContext = React.createContext({
//   markNotificationAsViewed: () => {},
//   refreshNotifications: () => {},
//   clearAllNotifications: () => {},
//   getViewedNotifications: () => [],
// })

// export const useNotifications = () => useContext(NotificationContext)

// /**
//  * Notifications Component
//  *
//  * This component displays notifications for all user roles:
//  * - Admin: Unassigned and completed cases
//  * - Radiologist: Assigned cases
//  * - Dental Clinic: Assigned and completed cases
//  */
// export default function Notifications() {
//   const { user } = useAuth()
//   const [notifications, setNotifications] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [activeTab, setActiveTab] = useState("unread")
//   const [refreshing, setRefreshing] = useState(false)
//   // Add a state to track if component is mounted
//   const [isMounted, setIsMounted] = useState(true)

//   const navigate = useNavigate()

//   // Get notification context functions
//   const { markNotificationAsViewed, clearAllNotifications, getViewedNotifications } = useNotifications()

//   /**
//    * Fetch notifications based on user role
//    * This is the main function that gets notifications from the API
//    * and applies the viewed status from localStorage
//    */
//   const fetchNotifications = useCallback(async () => {
//     if (!isMounted) return

//     setLoading(true)
//     try {
//       console.log(`NOTIFICATIONS: Fetching notifications for ${user.role} role...`)
//       let notificationsData = []

//       // Different API calls and notification types based on user role
//       if (user.role === "admin") {
//         const response = await getAllCases()
//         if (response.success && response.data) {
//           // For admin: Show notifications for new unassigned cases and completed cases
//           const unassignedCases = response.data
//             .filter((c) => c.caseStatus === "SUBMITTED")
//             .map((c) => ({
//               id: `unassigned-${c.patientId}`,
//               type: "unassigned",
//               message: `New unassigned case`,
//               data: c,
//               timestamp: new Date().getTime() - c.patientId * 1000, // Mock timestamp for sorting
              
//             }))

//           const completedCases = response.data
//             .filter((c) => c.caseStatus === "COMPLETED")
//             .map((c) => ({
//               id: `completed-${c.patientId}`,
//               type: "completed",
//               message: `Case has been completed`,
//               data: c,
//               timestamp: new Date().getTime() - c.patientId * 1000, // Mock timestamp for sorting
//             }))

//           notificationsData = [...unassignedCases, ...completedCases]
//         }
//       } else if (user.role === "radiologist") {
//         const response = await getRadiologistCases()
//         if (response.success && response.data) {
//           // For radiologist: Show notifications for newly assigned cases
//           notificationsData = response.data
//             .filter((c) => c.caseStatus === "ASSIGNED")
//             .map((c) => ({
//               id: `assigned-${c.patientId}`,
//               type: "assigned",
//               message: `New case assigned`,
//               data: c,
//               timestamp: new Date().getTime() - c.patientId * 1000, // Mock timestamp for sorting
//             }))
//         }
//       } else if (user.role === "user") {
//         const response = await getSubmittedCases()
//         if (response.success && response.data) {
//           // For dental clinic: Show notifications for assigned AND completed cases
//           const assignedCases = response.data
//             .filter((c) => c.caseStatus === "ASSIGNED")
//             .map((c) => ({
//               id: `assigned-${c.patientId}`,
//               type: "assigned",
//               message: `Case has been assigned to radiologist`,
//               data: c,
//               timestamp: new Date().getTime() - c.patientId * 1000, // Mock timestamp for sorting
//             }))

//           const completedCases = response.data
//             .filter((c) => c.caseStatus === "COMPLETED")
//             .map((c) => ({
//               id: `completed-${c.patientId}`,
//               message: `Report is now available`,
//               type: "completed",
//               data: c,
//               timestamp: new Date().getTime() - c.patientId * 1000, // Mock timestamp for sorting
//             }))

//           notificationsData = [...assignedCases, ...completedCases]
//         }
//       }

//       // IMPORTANT: Get viewed notifications directly from localStorage via the context function
//       // This ensures we always have the latest data
//       const viewedNotifications = getViewedNotifications()
//       console.log("NOTIFICATIONS: Current viewed notifications:", viewedNotifications)

//       // Add a 'viewed' property to each notification based on localStorage data
//       notificationsData = notificationsData.map((notification) => ({
//         ...notification,
//         viewed: viewedNotifications.includes(notification.id),
//       }))

//       // Sort notifications with latest at the top (by timestamp)
//       notificationsData.sort((a, b) => a.timestamp - b.timestamp)

//       if (isMounted) {
//         setNotifications(notificationsData)
//         console.log("NOTIFICATIONS: Notifications updated:", notificationsData)
//       }
//     } catch (error) {
//       console.error("NOTIFICATIONS: Error fetching notifications:", error)
//       if (isMounted) {
//         setNotifications([])
//       }
//     } finally {
//       if (isMounted) {
//         setLoading(false)
//         setRefreshing(false)
//       }
//     }
//   }, [user.role, getViewedNotifications, isMounted])

//   // Fetch notifications when component mounts
//   useEffect(() => {
//     setIsMounted(true)
//     fetchNotifications()

//     // Clean up function to set isMounted to false when component unmounts
//     return () => {
//       setIsMounted(false)
//     }
//   }, [fetchNotifications])

//   /**
//    * Handle marking a notification as read
//    * This updates both the local state and localStorage via the context
//    */
//   const handleMarkAsRead = (notificationId) => {
//     console.log("NOTIFICATIONS: Marking notification as read:", notificationId)

//     // Call the context function to update localStorage
//     markNotificationAsViewed(notificationId)

//     // Update local state to mark this notification as viewed
//     setNotifications((prevNotifications) =>
//       prevNotifications.map((n) => (n.id === notificationId ? { ...n, viewed: true } : n)),
//     )
//   }

//   /**
//    * Handle clearing all read notifications
//    */
//   const handleClearAllRead = () => {
//     clearAllNotifications()
//     fetchNotifications() // Refresh notifications after clearing
//   }

//   /**
//    * Handle manual refresh
//    */
//   const handleRefresh = () => {
//     setRefreshing(true)
//     fetchNotifications()
//   }

//   /**
//    * Handle viewing a case
//    */
//   const handleViewCase = (notification) => {
//     // Mark the notification as read when viewing the case
//     if (!notification.viewed) {
//       handleMarkAsRead(notification.id)
//     }

//     // Store the patient ID in localStorage for the cases page to use
//     localStorage.setItem("view_case_patient_id", notification.data.patientId)

//     // Store the case status to determine which tab to show
//     localStorage.setItem("view_case_status", notification.data.caseStatus)

//     // Determine which page to navigate to based on user role
//     let path = ""

//     if (user.role === "admin") {
//       path = "/dashboard/admin/assign-cases"
//     } else if (user.role === "radiologist") {
//       path = "/dashboard/radiologist/manage-cases"
//     } else if (user.role === "user") {
//       path = "/dashboard/user/track-cases"
//     }

//     // Navigate to the cases page
//     navigate(path)
//   }

//   // Get badge color based on notification type
//   const getBadgeColor = (type) => {
//     switch (type) {
//       case "unassigned":
//         return "warning"
//       case "assigned":
//         return "primary"
//       case "completed":
//         return "success"
//       default:
//         return "secondary"
//     }
//   }

//   // Get icon based on notification type
//   const getNotificationIcon = (type) => {
//     switch (type) {
//       case "unassigned":
//         return <Clock size={18} className="text-warning" />
//       case "assigned":
//         return <FileText size={18} className="text-primary" />
//       case "completed":
//         return <CheckCircle size={18} className="text-success" />
//       default:
//         return <Bell size={18} />
//     }
//   }

//   // Filter notifications based on active tab
//   const filteredNotifications = notifications.filter((notification) =>
//     activeTab === "unread" ? !notification.viewed : notification.viewed,
//   )

//   return (
//     <Card>
//       <Card.Body>
//         <Card.Title className="d-flex align-items-center mb-3">
//           <Bell className="me-2" /> Notifications
//           <Tooth size={18} className="ms-2 text-primary" />
//           <Button
//             variant="outline-secondary"
//             size="sm"
//             className="ms-auto d-flex align-items-center"
//             onClick={handleRefresh}
//             disabled={refreshing}
//           >
//             <RefreshCw size={14} className={`me-1 ${refreshing ? "animate-spin" : ""}`} />
//             {refreshing ? "Refreshing..." : "Refresh"}
//           </Button>
//         </Card.Title>

//         {/* Tabs for Unread and Read notifications */}
//         <Nav variant="tabs" className="mb-3">
//           <Nav.Item>
//             <Nav.Link
//               active={activeTab === "unread"}
//               onClick={() => setActiveTab("unread")}
//               className="d-flex align-items-center"
//             >
//               Unread
//               {notifications.filter((n) => !n.viewed).length > 0 && (
//                 <Badge bg="danger" className="ms-2">
//                   {notifications.filter((n) => !n.viewed).length}
//                 </Badge>
//               )}
//             </Nav.Link>
//           </Nav.Item>
//           <Nav.Item>
//             <Nav.Link active={activeTab === "read"} onClick={() => setActiveTab("read")}>
//               Read
//             </Nav.Link>
//           </Nav.Item>
//         </Nav>

//         {/* Clear All button for read notifications */}
//         {activeTab === "read" && filteredNotifications.length > 0 && (
//           <div className="d-flex justify-content-end mb-3">
//             <Button
//               variant="outline-danger"
//               size="sm"
//               onClick={handleClearAllRead}
//               className="d-flex align-items-center"
//             >
//               <Trash2 size={14} className="me-1" /> Clear All
//             </Button>
//           </div>
//         )}

//         {loading ? (
//           <div className="text-center py-4">
//             <Spinner animation="border" role="status">
//               <span className="visually-hidden">Loading...</span>
//             </Spinner>
//           </div>
//         ) : filteredNotifications.length === 0 ? (
//           <div className="text-center py-4 text-muted">
//             <Bell size={40} className="mb-3 opacity-50" />
//             <p>No {activeTab} notifications</p>
//           </div>
//         ) : (
//           <ListGroup variant="flush">
//             {filteredNotifications.map((notification) => (
//               <ListGroup.Item
//                 key={notification.id}
//                 className={`py-3 notification-card ${notification.type} ${notification.viewed ? "bg-light" : "bg-white"}`}
//               >
//                 <Row>
//                   <Col xs={12}>
//                     <div className="d-flex align-items-center mb-2">
//                       <div className="me-2">{getNotificationIcon(notification.type)}</div>
//                       <div className="fw-bold">
//                         {notification.message}
//                         <Badge bg={getBadgeColor(notification.type)} className="ms-2">
//                           {notification.type}
//                         </Badge>
//                       </div>
//                     </div>
//                   </Col>
//                   <Col xs={12}>
//                     <Card className="bg-light mb-2">
//                       <Card.Body className="py-2 px-3">
//                         <Row>
//                           <Col xs={6} md={4} className="mb-1">
//                             <small className="text-muted">Patient ID:</small>
//                             <div>{notification.data.patientId}</div>
//                           </Col>
//                           <Col xs={6} md={4} className="mb-1">
//                             <small className="text-muted">Patient Name:</small>
//                             <div>{notification.data.patientName}</div>
//                           </Col>
//                           <Col xs={6} md={4} className="mb-1">
//                             <small className="text-muted">Center:</small>
//                             <div>{notification.data.centerName}</div>
//                           </Col>
//                           {notification.data.assignedTo && (
//                             <Col xs={6} md={4} className="mb-1">
//                               <small className="text-muted">Assigned To:</small>
//                               <div>{notification.data.assignedTo}</div>
//                             </Col>
//                           )}
//                           {notification.data.assignedBy && (
//                             <Col xs={6} md={4} className="mb-1">
//                               <small className="text-muted">Assigned By:</small>
//                               <div>{notification.data.assignedBy}</div>
//                             </Col>
//                           )}
//                         </Row>
//                       </Card.Body>
//                     </Card>
//                   </Col>
//                   <Col xs={12} className="text-end">
//                     <Button
//                       variant="outline-primary"
//                       size="sm"
//                       className="me-2"
//                       onClick={() => handleViewCase(notification)}
//                     >
//                       <Eye size={16} className="me-1" /> View Case
//                     </Button>
//                     {!notification.viewed && (
//                       <Button variant="outline-secondary" size="sm" onClick={() => handleMarkAsRead(notification.id)}>
//                         Mark as read
//                       </Button>
//                     )}
//                   </Col>
//                 </Row>
//               </ListGroup.Item>
//             ))}
//           </ListGroup>
//         )}
//       </Card.Body>
//     </Card>
//   )
// }
// "use client"

// import React, { useState, useEffect, useContext, useCallback } from "react"
// import { Card, ListGroup, Badge, Button, Spinner, Row, Col, Nav } from "react-bootstrap"
// import { useAuth } from "../../../contexts/AuthContext"
// import { getAllCases, getRadiologistCases, getSubmittedCases } from "../../../utils/api"
// import { Bell, CheckCircle, Clock, FileText, SmileIcon as Tooth, Eye, Trash2, RefreshCw } from "lucide-react"
// import { useNavigate } from "react-router-dom"

// // Create a context with simplified functionality
// export const NotificationContext = React.createContext({
//   markNotificationAsViewed: () => {},
//   refreshNotifications: () => {},
//   clearAllNotifications: () => {},
//   getViewedNotifications: () => [],
//   inspectLocalStorage: () => {},
// })

// export const useNotifications = () => useContext(NotificationContext)

// /**
//  * Notifications Component
//  *
//  * This component displays notifications for all user roles:
//  * - Admin: Unassigned and completed cases
//  * - Radiologist: Assigned cases
//  * - Dental Clinic: Assigned and completed cases
//  */
// export default function Notifications() {
//   const { user } = useAuth()
//   const [notifications, setNotifications] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [activeTab, setActiveTab] = useState("unread")
//   const [refreshing, setRefreshing] = useState(false)
//   // Add a state to track if component is mounted
//   const [isMounted, setIsMounted] = useState(true)
//   // Add a state to track viewed notifications
//   const [viewedNotifications, setViewedNotifications] = useState([])

//   const navigate = useNavigate()

//   // Get notification context functions
//   const { markNotificationAsViewed, clearAllNotifications, getViewedNotifications, inspectLocalStorage } =
//     useNotifications()

//   // Helper function to get the storage key
//   const getStorageKey = useCallback(() => {
//     if (!user || !user.role) {
//       console.error("NOTIFICATIONS: No user role available for storage key")
//       return null
//     }
//     return `${user.role}_viewed_notifications`
//   }, [user])

//   // Load viewed notifications directly from localStorage
//   const loadViewedNotificationsDirectly = useCallback(() => {
//     const storageKey = getStorageKey()
//     if (!storageKey) return []

//     try {
//       console.log(`NOTIFICATIONS: Loading viewed notifications directly from key: ${storageKey}`)
//       const rawData = localStorage.getItem(storageKey)
//       console.log(`NOTIFICATIONS: Raw localStorage data: ${rawData}`)

//       // Try to parse the data
//       let storedNotifications = []
//       try {
//         storedNotifications = JSON.parse(rawData || "[]")
//       } catch (e) {
//         console.error("NOTIFICATIONS: Error parsing localStorage data:", e)
//         // Reset if there's an error
//         localStorage.setItem(storageKey, JSON.stringify([]))
//       }

//       console.log("NOTIFICATIONS: Loaded viewed notifications directly:", storedNotifications)
//       setViewedNotifications(storedNotifications)
//       return storedNotifications
//     } catch (error) {
//       console.error("NOTIFICATIONS: Error loading viewed notifications directly:", error)
//       return []
//     }
//   }, [user, getStorageKey])

//   // Load viewed notifications on component mount
//   useEffect(() => {
//     if (user && user.role) {
//       loadViewedNotificationsDirectly()
//     }
//   }, [user, loadViewedNotificationsDirectly])

//   /**
//    * Fetch notifications based on user role
//    * This is the main function that gets notifications from the API
//    * and applies the viewed status from localStorage
//    */
//   const fetchNotifications = useCallback(async () => {
//     if (!isMounted || !user || !user.role) return

//     setLoading(true)
//     try {
//       console.log(`NOTIFICATIONS: Fetching notifications for ${user.role} role...`)
//       let notificationsData = []

//       // Different API calls and notification types based on user role
//       if (user.role === "admin") {
//         const response = await getAllCases()
//         if (response.success && response.data) {
//           // For admin: Show notifications for new unassigned cases and completed cases
//           const unassignedCases = response.data
//             .filter((c) => c.caseStatus === "SUBMITTED")
//             .map((c) => ({
//               id: `unassigned-${c.patientId}`,
//               type: "unassigned",
//               message: `New unassigned case`,
//               data: c,
//               timestamp: new Date().getTime() - c.patientId * 1000, // Mock timestamp for sorting
//             }))

//           const completedCases = response.data
//             .filter((c) => c.caseStatus === "COMPLETED")
//             .map((c) => ({
//               id: `completed-${c.patientId}`,
//               type: "completed",
//               message: `Case has been completed`,
//               data: c,
//               timestamp: new Date().getTime() - c.patientId * 1000, // Mock timestamp for sorting
//             }))

//           notificationsData = [...unassignedCases, ...completedCases]
//         }
//       } else if (user.role === "radiologist") {
//         const response = await getRadiologistCases()
//         if (response.success && response.data) {
//           // For radiologist: Show notifications for newly assigned cases
//           notificationsData = response.data
//             .filter((c) => c.caseStatus === "ASSIGNED")
//             .map((c) => ({
//               id: `assigned-${c.patientId}`,
//               type: "assigned",
//               message: `New case assigned`,
//               data: c,
//               timestamp: new Date().getTime() - c.patientId * 1000, // Mock timestamp for sorting
//             }))
//         }
//       } else if (user.role === "user") {
//         const response = await getSubmittedCases()
//         if (response.success && response.data) {
//           // For dental clinic: Show notifications for assigned AND completed cases
//           const assignedCases = response.data
//             .filter((c) => c.caseStatus === "ASSIGNED")
//             .map((c) => ({
//               id: `assigned-${c.patientId}`,
//               type: "assigned",
//               message: `Case has been assigned to radiologist`,
//               data: c,
//               timestamp: new Date().getTime() - c.patientId * 1000, // Mock timestamp for sorting
//             }))

//           const completedCases = response.data
//             .filter((c) => c.caseStatus === "COMPLETED")
//             .map((c) => ({
//               id: `completed-${c.patientId}`,
//               message: `Report is now available`,
//               type: "completed",
//               data: c,
//               timestamp: new Date().getTime() - c.patientId * 1000, // Mock timestamp for sorting
//             }))

//           notificationsData = [...assignedCases, ...completedCases]
//         }
//       }

//       // IMPORTANT: Get viewed notifications directly from localStorage
//       // First try to get from context
//       let viewedNotificationsFromContext = getViewedNotifications()
//       console.log("NOTIFICATIONS: Viewed notifications from context:", viewedNotificationsFromContext)

//       // If empty, try to get directly from localStorage
//       if (!viewedNotificationsFromContext || viewedNotificationsFromContext.length === 0) {
//         viewedNotificationsFromContext = loadViewedNotificationsDirectly()
//         console.log("NOTIFICATIONS: Viewed notifications loaded directly:", viewedNotificationsFromContext)
//       }

//       // Add a 'viewed' property to each notification based on localStorage data
//       notificationsData = notificationsData.map((notification) => ({
//         ...notification,
//         viewed: viewedNotificationsFromContext.includes(notification.id),
//       }))

//       // Sort notifications with latest at the top based on updatedAt timestamp
//       notificationsData.sort((a, b) => {
//         // If data.updatedAt exists on both objects, use it for sorting
//         if (a.data?.updatedAt && b.data?.updatedAt) {
//           return new Date(b.data.updatedAt) - new Date(a.data.updatedAt)
//         }

//         // Fallback to timestamp sorting if updatedAt is not available
//         return b.timestamp - a.timestamp
//       })

//       if (isMounted) {
//         setNotifications(notificationsData)
//         console.log("NOTIFICATIONS: Notifications updated:", notificationsData)
//       }
//     } catch (error) {
//       console.error("NOTIFICATIONS: Error fetching notifications:", error)
//       if (isMounted) {
//         setNotifications([])
//       }
//     } finally {
//       if (isMounted) {
//         setLoading(false)
//         setRefreshing(false)
//       }
//     }
//   }, [user, getViewedNotifications, isMounted, loadViewedNotificationsDirectly])

//   // Fetch notifications when component mounts
//   useEffect(() => {
//     setIsMounted(true)

//     // Inspect localStorage for debugging
//     if (inspectLocalStorage) {
//       inspectLocalStorage()
//     }

//     // Load viewed notifications directly
//     loadViewedNotificationsDirectly()

//     // Fetch notifications
//     fetchNotifications()

//     // Clean up function to set isMounted to false when component unmounts
//     return () => {
//       setIsMounted(false)
//     }
//   }, [fetchNotifications, inspectLocalStorage, loadViewedNotificationsDirectly])

//   /**
//    * Handle marking a notification as read
//    * This updates both the local state and localStorage via the context
//    */
//   const handleMarkAsRead = (notificationId) => {
//     console.log("NOTIFICATIONS: Marking notification as read:", notificationId)

//     // Call the context function to update localStorage
//     markNotificationAsViewed(notificationId)

//     // Also update localStorage directly as a fallback
//     try {
//       const storageKey = getStorageKey()
//       if (storageKey) {
//         const currentViewedNotifications = JSON.parse(localStorage.getItem(storageKey) || "[]")
//         if (!currentViewedNotifications.includes(notificationId)) {
//           const updatedViewedNotifications = [...currentViewedNotifications, notificationId]
//           localStorage.setItem(storageKey, JSON.stringify(updatedViewedNotifications))
//           console.log(
//             `NOTIFICATIONS: Directly updated localStorage with key ${storageKey}:`,
//             updatedViewedNotifications,
//           )

//           // Update local state
//           setViewedNotifications(updatedViewedNotifications)
//         }
//       }
//     } catch (error) {
//       console.error("NOTIFICATIONS: Error directly updating localStorage:", error)
//     }

//     // Update local state to mark this notification as viewed
//     setNotifications((prevNotifications) =>
//       prevNotifications.map((n) => (n.id === notificationId ? { ...n, viewed: true } : n)),
//     )

//     // Switch to the "read" tab to show the newly read notification
//     // setActiveTab("read")
//   }

//   /**
//    * Handle clearing all read notifications
//    */
//   const handleClearAllRead = () => {
//     clearAllNotifications()

//     // Also clear localStorage directly as a fallback
//     try {
//       const storageKey = getStorageKey()
//       if (storageKey) {
//         localStorage.setItem(storageKey, JSON.stringify([]))
//         console.log(`NOTIFICATIONS: Directly cleared localStorage with key ${storageKey}`)

//         // Update local state
//         setViewedNotifications([])
//       }
//     } catch (error) {
//       console.error("NOTIFICATIONS: Error directly clearing localStorage:", error)
//     }

//     fetchNotifications() // Refresh notifications after clearing
//   }

//   /**
//    * Handle manual refresh
//    */
//   const handleRefresh = () => {
//     setRefreshing(true)

//     // Reload viewed notifications directly
//     loadViewedNotificationsDirectly()

//     // Fetch notifications
//     fetchNotifications()
//   }

//   /**
//    * Handle viewing a case
//    */
//   const handleViewCase = (notification) => {
//     // Mark the notification as read when viewing the case
//     if (!notification.viewed) {
//       handleMarkAsRead(notification.id)
//     }

//     // Store the patient ID in localStorage for the cases page to use
//     localStorage.setItem("view_case_patient_id", notification.data.patientId)

//     // Store the case status to determine which tab to show
//     localStorage.setItem("view_case_status", notification.data.caseStatus)

//     // Determine which page to navigate to based on user role
//     let path = ""

//     if (user.role === "admin") {
//       path = "/dashboard/admin/assign-cases"
//     } else if (user.role === "radiologist") {
//       path = "/dashboard/radiologist/manage-cases"
//     } else if (user.role === "user") {
//       path = "/dashboard/user/track-cases"
//     }

//     // Navigate to the cases page
//     navigate(path)
//   }

//   // Get badge color based on notification type
//   const getBadgeColor = (type) => {
//     switch (type) {
//       case "unassigned":
//         return "warning"
//       case "assigned":
//         return "primary"
//       case "completed":
//         return "success"
//       default:
//         return "secondary"
//     }
//   }

//   // Get icon based on notification type
//   const getNotificationIcon = (type) => {
//     switch (type) {
//       case "unassigned":
//         return <Clock size={18} className="text-warning" />
//       case "assigned":
//         return <FileText size={18} className="text-primary" />
//       case "completed":
//         return <CheckCircle size={18} className="text-success" />
//       default:
//         return <Bell size={18} />
//     }
//   }

//   // Filter notifications based on active tab
//   const filteredNotifications = notifications.filter((notification) =>
//     activeTab === "unread" ? !notification.viewed : notification.viewed,
//   )

//   return (
//     <Card>
//       <Card.Body>
//         <Card.Title className="d-flex align-items-center mb-3">
//           <Bell className="me-2" /> Notifications
//           <Tooth size={18} className="ms-2 text-primary" />
//           <Button
//             variant="outline-secondary"
//             size="sm"
//             className="ms-auto d-flex align-items-center"
//             onClick={handleRefresh}
//             disabled={refreshing}
//           >
//             <RefreshCw size={14} className={`me-1 ${refreshing ? "animate-spin" : ""}`} />
//             {refreshing ? "Refreshing..." : "Refresh"}
//           </Button>
//         </Card.Title>

//         {/* Tabs for Unread and Read notifications */}
//         <Nav variant="tabs" className="mb-3">
//           <Nav.Item>
//             <Nav.Link
//               active={activeTab === "unread"}
//               onClick={() => setActiveTab("unread")}
//               className="d-flex align-items-center"
//             >
//               Unread
//               {notifications.filter((n) => !n.viewed).length > 0 && (
//                 <Badge bg="danger" className="ms-2">
//                   {notifications.filter((n) => !n.viewed).length}
//                 </Badge>
//               )}
//             </Nav.Link>
//           </Nav.Item>
//           <Nav.Item>
//             <Nav.Link active={activeTab === "read"} onClick={() => setActiveTab("read")}>
//               Read
//             </Nav.Link>
//           </Nav.Item>
//         </Nav>

//         {/* Clear All button for read notifications */}
//         {activeTab === "read" && filteredNotifications.length > 0 && (
//           <div className="d-flex justify-content-end mb-3">
//             <Button
//               variant="outline-danger"
//               size="sm"
//               onClick={handleClearAllRead}
//               className="d-flex align-items-center"
//             >
//               <Trash2 size={14} className="me-1" /> Clear All
//             </Button>
//           </div>
//         )}

//         {loading ? (
//           <div className="text-center py-4">
//             <Spinner animation="border" role="status">
//               <span className="visually-hidden">Loading...</span>
//             </Spinner>
//           </div>
//         ) : filteredNotifications.length === 0 ? (
//           <div className="text-center py-4 text-muted">
//             <Bell size={40} className="mb-3 opacity-50" />
//             <p>No {activeTab} notifications</p>
//           </div>
//         ) : (
//           <ListGroup variant="flush">
//             {filteredNotifications.map((notification) => (
//               <ListGroup.Item
//                 key={notification.id}
//                 className={`py-3 notification-card ${notification.type} ${notification.viewed ? "bg-light" : "bg-white"}`}
//               >
//                 <Row>
//                   <Col xs={12}>
//                     <div className="d-flex align-items-center mb-2">
//                       <div className="me-2">{getNotificationIcon(notification.type)}</div>
//                       <div className="fw-bold">
//                         {notification.message}
//                         <Badge bg={getBadgeColor(notification.type)} className="ms-2">
//                           {notification.type}
//                         </Badge>
//                       </div>
//                     </div>
//                   </Col>
//                   <Col xs={12}>
//                     <Card className="bg-light mb-2">
//                       <Card.Body className="py-2 px-3">
//                         <Row>
//                           <Col xs={6} md={4} className="mb-1">
//                             <small className="text-muted">Patient ID:</small>
//                             <div>{notification.data.patientId}</div>
//                           </Col>
//                           <Col xs={6} md={4} className="mb-1">
//                             <small className="text-muted">Patient Name:</small>
//                             <div>{notification.data.patientName}</div>
//                           </Col>
//                           <Col xs={6} md={4} className="mb-1">
//                             <small className="text-muted">Center:</small>
//                             <div>{notification.data.centerName}</div>
//                           </Col>
//                           {notification.data.assignedTo && (
//                             <Col xs={6} md={4} className="mb-1">
//                               <small className="text-muted">Assigned To:</small>
//                               <div>{notification.data.assignedTo}</div>
//                             </Col>
//                           )}
//                           {notification.data.assignedBy && (
//                             <Col xs={6} md={4} className="mb-1">
//                               <small className="text-muted">Assigned By:</small>
//                               <div>{notification.data.assignedBy}</div>
//                             </Col>
//                           )}
//                         </Row>
//                       </Card.Body>
//                     </Card>
//                   </Col>
//                   <Col xs={12} className="text-end">
//                     <Button
//                       variant="outline-primary"
//                       size="sm"
//                       className="me-2"
//                       onClick={() => handleViewCase(notification)}
//                     >
//                       <Eye size={16} className="me-1" /> View Case
//                     </Button>
//                     {!notification.viewed && (
//                       <Button variant="outline-secondary" size="sm" onClick={() => handleMarkAsRead(notification.id)}>
//                         Mark as read
//                       </Button>
//                     )}
//                   </Col>
//                 </Row>
//               </ListGroup.Item>
//             ))}
//           </ListGroup>
//         )}
//       </Card.Body>
//     </Card>
//   )
// }


"use client"

import { useState, useEffect, useCallback } from "react"
import { Card, Nav, Badge, ListGroup, Button, Alert, Row, Col, Spinner } from "react-bootstrap"
import { Bell, Check, Trash2, Eye, RefreshCw, Clock, FileText, CheckCircle } from "lucide-react"
import { useAuth } from "../../../contexts/AuthContext"
import { getNotifications, markNotificationAsRead, clearNotification, clearAllNotifications } from "../../../utils/api"
import { useNavigate } from "react-router-dom"

/**
 * Notifications Component
 *
 * This component displays notifications and allows users to interact with them.
 * It shows both unread and read notifications in separate tabs.
 *
 * Notifications are fetched from the backend API when the component mounts.
 */
export default function Notifications() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState("unread")
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [refreshing, setRefreshing] = useState(false)

  const navigate = useNavigate()

  // Fetch notifications from the API
  const fetchNotifications = useCallback(async () => {
    if (!user) return

    setLoading(true)
    try {
      console.log(`Fetching notifications for ${user.role} role...`)

      // Call the API to get notifications
      const response = await getNotifications()

      if (response.success && response.data) {
        // Sort notifications with latest at the top based on timestamp
        const sortedNotifications = [...response.data].sort((a, b) => {
          return new Date(b.updatedAt) - new Date(a.updatedAt)
        })

        setNotifications(sortedNotifications)
        console.log("Notifications updated:", sortedNotifications)
      } else {
        setError(response.message || "Failed to load notifications")
      }
    } catch (error) {
      console.error("Error fetching notifications:", error)
      setNotifications([])
      setError("Failed to load notifications. Please try again.")
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [user])

  // Fetch notifications when component mounts
  useEffect(() => {
    fetchNotifications()
  }, [fetchNotifications])

  // Handle marking a notification as read
  const handleMarkAsRead = async (patientId) => {
    console.log("Marking notification as read:", patientId)

    try {
      const response = await markNotificationAsRead(patientId)

      if (response.success) {
        // Update local state to mark this notification as read
        setNotifications((prevNotifications) =>
          prevNotifications.map((n) => (n.patientId === patientId ? { ...n, notificationStatus: "READ" } : n)),
        )
      } else {
        console.error("Failed to mark notification as read:", response.message)
      }
    } catch (error) {
      console.error("Error marking notification as read:", error)
    }
  }

  // Handle clearing a notification
  const handleClearNotification = async (patientId) => {
    console.log("Clearing notification:", patientId)

    try {
      const response = await clearNotification(patientId)

      if (response.success) {
        // Remove this notification from the local state
        setNotifications((prevNotifications) => prevNotifications.filter((n) => n.patientId !== patientId))
      } else {
        console.error("Failed to clear notification:", response.message)
      }
    } catch (error) {
      console.error("Error clearing notification:", error)
    }
  }

  // Handle clearing all read notifications
  const handleClearAllRead = async () => {
    console.log("Clearing all read notifications")

    try {
      const response = await clearAllNotifications()

      if (response.success) {
        // Remove all read notifications from the local state
        setNotifications((prevNotifications) => prevNotifications.filter((n) => n.notificationStatus !== "READ"))
      } else {
        console.error("Failed to clear all notifications:", response.message)
      }
    } catch (error) {
      console.error("Error clearing all notifications:", error)
    }
  }

  // Handle manual refresh
  const handleRefresh = () => {
    setRefreshing(true)
    fetchNotifications()
  }

  // Handle viewing a case
  const handleViewCase = (notification) => {
    // // Mark the notification as read when viewing the case
    // if (notification.notificationStatus !== "READ") {
    //   handleMarkAsRead(notification.patientId)
    // }

    // Store the patient ID in localStorage for the cases page to use
    localStorage.setItem("view_case_patient_id", notification.patientId)

    // Store the case status to determine which tab to show
    localStorage.setItem("view_case_status", notification.caseStatus)

    // Determine which page to navigate to based on user role
    let path = ""

    if (user.role === "admin") {
      path = "/dashboard/admin/assign-cases"
    } else if (user.role === "radiologist") {
      path = "/dashboard/radiologist/manage-cases"
    } else if (user.role === "user") {
      path = "/dashboard/user/track-cases"
    }

    // Navigate to the cases page
    navigate(path)
  }

  // Get badge color based on case status
  const getBadgeColor = (caseStatus) => {
    switch (caseStatus) {
      case "SUBMITTED":
        return "warning"
      case "ASSIGNED":
        return "primary"
      case "COMPLETED":
        return "success"
      default:
        return "secondary"
    }
  }

  // Get notification type based on case status
  const getNotificationType = (caseStatus) => {
    switch (caseStatus) {
      case "SUBMITTED":
        return "unassigned"
      case "ASSIGNED":
        return "assigned"
      case "COMPLETED":
        return "completed"
      default:
        return "unknown"
    }
  }

  // Get icon based on case status
  const getNotificationIcon = (caseStatus) => {
    switch (caseStatus) {
      case "SUBMITTED":
        return <Clock size={18} className="text-warning" />
      case "ASSIGNED":
        return <FileText size={18} className="text-primary" />
      case "COMPLETED":
        return <CheckCircle size={18} className="text-success" />
      default:
        return <Bell size={18} />
    }
  }

  // Get notification message based on case status and user role
  const getNotificationMessage = (notification) => {
    const { caseStatus } = notification

    switch (caseStatus) {
      case "SUBMITTED":
        return "New unassigned case"
      case "ASSIGNED":
        return user.role === "user" ? "Case has been assigned to radiologist" : "New case assigned"
      case "COMPLETED":
        return user.role === "user" ? "Report is now available" : "Case has been completed"
      default:
        return "New notification"
    }
  }

  // Format timestamp to relative time (e.g., "2 hours ago")
  const formatRelativeTime = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now - date
    const diffSec = Math.floor(diffMs / 1000)
    const diffMin = Math.floor(diffSec / 60)
    const diffHour = Math.floor(diffMin / 60)
    const diffDay = Math.floor(diffHour / 24)

    if (diffDay > 0) {
      return `${diffDay} day${diffDay > 1 ? "s" : ""} ago`
    } else if (diffHour > 0) {
      return `${diffHour} hour${diffHour > 1 ? "s" : ""} ago`
    } else if (diffMin > 0) {
      return `${diffMin} minute${diffMin > 1 ? "s" : ""} ago`
    } else {
      return "Just now"
    }
  }

  // Filter notifications based on active tab
  const filteredNotifications = notifications.filter((notification) => {
    // Filter based on active tab
    return activeTab === "unread"
      ? notification.notificationStatus !== "READ"
      : notification.notificationStatus === "READ"
  })

  // Count unread and read notifications
  const unreadCount = notifications.filter((n) => n.notificationStatus !== "READ").length
  const readCount = notifications.filter((n) => n.notificationStatus === "READ").length

  return (
    <Card>
      <Card.Body>
        <Card.Title className="d-flex align-items-center mb-3">
          <Bell className="me-2" /> Notifications
          <Button
            variant="outline-secondary"
            size="sm"
            className="ms-auto d-flex align-items-center"
            onClick={handleRefresh}
            disabled={refreshing}
          >
            <RefreshCw size={14} className={`me-1 ${refreshing ? "animate-spin" : ""}`} />
            {refreshing ? "Refreshing..." : "Refresh"}
          </Button>
        </Card.Title>

        {/* Tabs for Unread and Read notifications */}
        <Nav variant="tabs" className="mb-3">
          <Nav.Item>
            <Nav.Link
              active={activeTab === "unread"}
              onClick={() => setActiveTab("unread")}
              className="d-flex align-items-center"
            >
              Unread
              {unreadCount > 0 && (
                <Badge bg="danger" className="ms-2">
                  {unreadCount}
                </Badge>
              )}
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link
              active={activeTab === "read"}
              onClick={() => setActiveTab("read")}
              className="d-flex align-items-center"
            >
              Read
              {readCount > 0 && (
                <Badge bg="secondary" className="ms-2">
                  {readCount}
                </Badge>
              )}
            </Nav.Link>
          </Nav.Item>
        </Nav>

        {/* Clear All button for read notifications */}
        {activeTab === "read" && readCount > 0 && (
          <div className="d-flex justify-content-end mb-3">
            <Button
              variant="outline-danger"
              size="sm"
              onClick={handleClearAllRead}
              className="d-flex align-items-center"
            >
              <Trash2 size={14} className="me-1" /> Clear All
            </Button>
          </div>
        )}

        {error && <Alert variant="danger">{error}</Alert>}

        {loading ? (
          <div className="text-center py-4">
            <Spinner animation="border" role="status">
              <span className="visually-hidden">Loading...</span>
            </Spinner>
          </div>
        ) : filteredNotifications.length === 0 ? (
          <div className="text-center py-4 text-muted">
            <Bell size={40} className="mb-3 opacity-50" />
            <p>No {activeTab} notifications</p>
          </div>
        ) : (
          <ListGroup variant="flush">
            {filteredNotifications.map((notification) => (
              <ListGroup.Item
                key={notification.patientId}
                className={`py-3 ${notification.notificationStatus === "READ" ? "bg-light" : "bg-white"}`}
              >
                <Row>
                  <Col xs={12}>
                    <div className="d-flex align-items-center mb-2">
                      <div className="me-2">{getNotificationIcon(notification.caseStatus)}</div>
                      <div className="fw-bold">
                        {getNotificationMessage(notification)}
                        <Badge bg={getBadgeColor(notification.caseStatus)} className="ms-2">
                          {getNotificationType(notification.caseStatus)}
                        </Badge>
                      </div>
                      <small className="text-muted ms-auto">{formatRelativeTime(notification.updatedAt)}</small>
                    </div>
                  </Col>
                  <Col xs={12}>
                    <Card className="bg-light mb-2">
                      <Card.Body className="py-2 px-3">
                        <Row>
                          <Col xs={6} md={4} className="mb-1">
                            <small className="text-muted">Patient ID:</small>
                            <div>{notification.patientId}</div>
                          </Col>
                          <Col xs={6} md={4} className="mb-1">
                            <small className="text-muted">Patient Name:</small>
                            <div>{notification.patientName}</div>
                          </Col>
                          <Col xs={6} md={4} className="mb-1">
                            <small className="text-muted">Center:</small>
                            <div>{notification.centerName}</div>
                          </Col>
                          {notification.assignedTo && (
                            <Col xs={6} md={4} className="mb-1">
                              <small className="text-muted">Assigned To:</small>
                              <div>{notification.assignedTo}</div>
                            </Col>
                          )}
                          {notification.assignedBy && (
                            <Col xs={6} md={4} className="mb-1">
                              <small className="text-muted">Assigned By:</small>
                              <div>{notification.assignedBy}</div>
                            </Col>
                          )}
                        </Row>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col xs={12} className="text-end">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      className="me-2"
                      onClick={() => handleViewCase(notification)}
                    >
                      <Eye size={16} className="me-1" /> View Case
                    </Button>

                    {activeTab === "unread" ? (
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => handleMarkAsRead(notification.patientId)}
                      >
                        <Check size={14} className="me-1" /> Mark as Read
                      </Button>
                    ) : (
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleClearNotification(notification.patientId)}
                      >
                        <Trash2 size={14} className="me-1" /> Clear
                      </Button>
                    )}
                  </Col>
                </Row>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Card.Body>
    </Card>
  )
}





