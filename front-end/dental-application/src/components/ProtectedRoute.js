// ProtectedRoute.js
// Component to protect routes based on user authentication and role
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// ProtectedRoute component
// Checks if the user is authenticated and has the required role to access the route
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  // If loading, show a loading indicator
  if (isLoading) {
    return <div>Loading...</div>;
  }

  // If user is not authenticated, redirect to login page
  if (!user) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  // If user doesn't have the required role, redirect to their dashboard
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={`/dashboard/${user.role}`} replace />;
  }

  // If all checks pass, render the protected content
  return typeof children === 'function' ? children({ user }) : children;
};

export default ProtectedRoute;
