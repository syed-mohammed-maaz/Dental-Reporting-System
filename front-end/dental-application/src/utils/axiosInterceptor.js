import axios from "axios";
import api, { refreshToken } from "./api";

/**
 * Determines if an access token has expired based on the error response.
 */
const isAccessTokenExpired = (error) => {
  console.log("Checking if access token expired...");
  return (
    error.response?.status === 401 &&
    ((error.response?.headers["x-token-status"] === "expired" &&
      error.response?.data?.error === "access_token_expired") ||
      (error.response?.headers["x-token-status"] === "missing" &&
        error.response?.data?.error === "access_token_missing"))
  );
};

/**
 * Determines if the refresh token is invalid or expired.
 */
const isRefreshTokenInvalid = (error) => {
  console.log(" Checking if refresh token is invalid...");
console.log(error.data.detail);
  return ((error.data.message === "Refresh Token missing" &&
     error.data.success === false && error.status === 400 ) ||(
  error.data.detail === "Invalid refresh token" ||"Refresh token has expired!"));
};


// Flag to track if a token refresh request is in progress
let isRefreshing = false;
// Store of waiting requests while refreshing the token
let failedQueue = [];
// Prevent multiple redirects
// let hasNavigated = false;

/**
 * Processes queued API requests after a token refresh attempt.
 */
const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      console.log(" Clearing failed requests - Not retrying after logout.");
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};


/**
 * Sets up Axios interceptors to handle authentication token expiration.
 */
const setupAxiosInterceptors = (navigate) => {
  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      console.log(" Interceptor Caught an Error:", error);
      console.log(" Full Error Response:", error.response);

      const originalRequest = error.config;

      // Handle expired access token
      if (isAccessTokenExpired(error) && !originalRequest._retry) {
        console.log(" Access Token Expired - Refreshing Token");
        if (isRefreshing) {
           // If we're already refreshing, queue this request
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          })
            .then(() => axios(originalRequest))
            .catch((err) => Promise.reject(err));
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          console.log(" Attempting to refresh token...");
          // Call refresh token endpoint
          const response = await refreshToken();
          console.log("Token refreshed! Retrying request...");
          processQueue(null, response);
          return axios(originalRequest);
        } catch (refreshError) {
          console.error("Refresh Token Failed:", refreshError.data);
          const result = isRefreshTokenInvalid(refreshError);
          // console.log(result,hasNavigated);
        
          // If refresh token is invalid/expired
          if (result ) {
            console.log(" Refresh Token is Invalid - Logging Out");
            // hasNavigated = true;
            // Clear any stored auth data
            localStorage.removeItem("user");
             // Show alert and redirect to login
            setTimeout(() => {
              alert("Your session has expired. Please log in again.");
              navigate("/");
            }, 100);
            return Promise.reject(refreshError);
          }
        
          return Promise.reject(refreshError);
        }
        
        finally {
          isRefreshing = false;
        }
      }

      return Promise.reject(error);
    }
  );
};


export default setupAxiosInterceptors;
