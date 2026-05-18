import axios from 'axios';

// API base URL
const API_URL = 'http://localhost:8080/api';

// Create an axios instance with custom config
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

// 🔹 Separate instance without interceptors for refresh token requests
const apiWithoutInterceptor = axios.create({
  baseURL: API_URL,
  withCredentials: true,  // Ensure cookies are sent
});


// Function to handle dental clinic registration
export const registerDentalClinic = async (clinicData) => {
  try {
    const response = await api.post('/register/dentalClinic', clinicData);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Function to handle radiologist registration
export const registerRadiologist = async (radiologistData) => {
  try {
    const response = await api.post('/register/radiologist', radiologistData);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Function to handle email login
export const loginWithEmail = async (credentials) => {
  try {
    const response = await api.post('/login/email', credentials);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Function to handle mobile login
export const loginWithMobile = async (credentials) => {
  try {
    const response = await api.post('/login/mobile', credentials);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Function to handle mobile login
export const requestOtp = async (credentials) => {
  try {
    const response = await api.post('/login/requestOtp', credentials);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Function to handle logout
export const logout = async () => {
  try {
    const response = await api.post('/login/logout');
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Function to handle password reset request
export const passwordResetRequest = async (credentials) => {
  try {
    const response = await api.post('/forgot-password/request', credentials);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

// Function to handle password reset functionality
export const passwordReset = async (credentials) => {
  try {
    const response = await api.post('/forgot-password/reset', credentials);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const uploadPatientData = async (patientData) => {
  try {
    const response = await api.post("/patients/upload", patientData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Your session has expired.Login again" };
  }
};


// Function to refresh token using the separate Axios instance
export const refreshToken = async () => {
  try {
    const response = await apiWithoutInterceptor.post("/login/refresh-token");
    return response.data;
  } catch (error) {
    throw error.response
  }
};
// ADMIN APIs

// Function to get all cases (unassigned, assigned, completed)
export const getAllCases = async () => {
  try {
    const response = await api.get("/admin/getCases")
        // Update notification count when component mounts
        if (window.updateNotificationCount) {
          window.updateNotificationCount()
        }
    return response.data
  } catch (error) {
    throw error.response?.data || { message: "Failed to fetch cases" }
  }
}

// Function to get available radiologists
export const getRadiologists = async () => {
  try {
    const response = await api.get("/admin/getRadiologists")
    return response.data
  } catch (error) {
    throw error.response?.data || { message: "Failed to fetch radiologists" }
  }
}

// Function to assign a case to a radiologist
export const assignCase = async (requestData) => {
  try {
    const response = await api.post("/admin/assignCase", requestData)
    return response.data
  } catch (error) {
    console.error("API Error in assignCase:", error)
    throw error.response?.data || { message: "Failed to assign case" }
  }
}
// Function to create a new admin account
export const createAdmin = async (adminData) => {
  try {
    const response = await api.post("/admin/createAdmin", adminData)
    return response.data
  } catch (error) {
    throw error.response?.data || { message: "Failed to create admin account" }
  }
}


// RADIOLOGIST APIs

// Function to get assigned cases for a radiologist
export const getRadiologistCases = async () => {
  try {
    const response = await api.get("/radiologist/getAssignedCases")
    return response.data
  } catch (error) {
    throw error.response?.data || { message: "Failed to fetch assigned cases" }
  }
}

// Function to generate and upload a radiology report
export const generateReport = async (reportData) => {
  try {
    const response = await api.post("/radiologist/generateReport", reportData)
    return response.data
  } catch (error) {
    console.error("API Error in generateReport:", error)
    throw error.response?.data || { message: "Failed to generate report" }
  }
}
// DENTAL CLINIC APIs

// Function to get submitted cases for a dental clinic
export const getSubmittedCases = async () => {
  try {
    const response = await api.get("/user/getSubmittedCases")
    return response.data
  } catch (error) {
    throw error.response?.data || { message: "Failed to fetch submitted cases" }
  }
}

// COMMON APIs

// Function to download prescription
export const downloadPrescription = async (patientId) => {
  try {
    const response = await api.get(`/patients/downloadPrescription/${patientId}`, {
      responseType: "blob",
    })
    return response.data
  } catch (error) {
    throw error.response?.data || { message: "Failed to download prescription" }
  }
}

// Function to download radiology report
export const downloadReport = async (patientId) => {
  try {
    const response = await api.get(`/patients/downloadReport/${patientId}`, {
      responseType: "blob",
    })
    return response.data
  } catch (error) {
    throw error.response?.data || { message: "Failed to download report" }
  }
}

// Function to download patient image
export const downloadImage = async (patientId) => {
  try {
    const response = await api.get(`/patients/downloadImage/${patientId}`, {
      responseType: "blob",
    })
    return response.data
  } catch (error) {
    throw error.response?.data || { message: "Failed to download image" }
  }
}

// USER MANAGEMENT APIs

// Function to get all users
export const getAllUsers = async () => {
  try {
    const response = await api.get("/admin/getAllUsers")
    return response.data
  } catch (error) {
    throw error.response?.data || { message: "Failed to fetch users" }
  }
}

// Function to delete a user
export const deleteUser = async (userId) => {
  try {
    const response = await api.delete(`/admin/deleteUser/${userId}`)
    return response.data
  } catch (error) {
    throw error.response?.data || { message: "Failed to delete user" }
  }
}

// Function to update a user
export const updateUser = async (userId, userData) => {
  try {
    const response = await api.put(`/admin/updateUser/${userId}`, userData)
    return response.data
  } catch (error) {
    throw error.response?.data || { message: "Failed to update user" }
  }
}


/**
 * Fetch notifications for the current user
 * Uses the JWT token in cookies to identify the user
 *
 * @returns {Promise<Object>} API response with notifications data
 */
export const getNotifications = async () => {
  try {
    const response = await api.get("/notifications/getNotifications")
    return response.data
  } catch (error) {
    console.error("Error fetching notifications:", error)
    return {
      success: false,
      message: "Failed to fetch notifications",
      data: [],
    }
  }
}

/**
 * Mark a notification as read
 *
 * @param {string} patientId - The patient ID of the notification to mark as read
 * @returns {Promise<Object>} API response
 */
export const markNotificationAsRead = async (patientId) => {
  try {
    const response = await api.put(`/notifications/mark-as-read?patientId=${patientId}`)
    return response.data
  } catch (error) {
    console.error("Error marking notification as read:", error)
    return {
      success: false,
      message: "Failed to mark notification as read",
    }
  }
}

/**
 * Clear a specific notification
 *
 * @param {string} patientId - The patient ID of the notification to clear
 * @returns {Promise<Object>} API response
 */
export const clearNotification = async (patientId) => {
  try {
    const response = await api.put(`/notifications/clear?patientId=${patientId}`)
    return response.data
  } catch (error) {
    console.error("Error clearing notification:", error)
    return {
      success: false,
      message: "Failed to clear notification",
    }
  }
}

/**
 * Clear all notifications for the current user
 *
 * @returns {Promise<Object>} API response
 */
export const clearAllNotifications = async () => {
  try {
    const response = await api.put("/notifications/clear-all")
    return response.data
  } catch (error) {
    console.error("Error clearing all notifications:", error)
    return {
      success: false,
      message: "Failed to clear all notifications",
    }
  }
}

export default api;
