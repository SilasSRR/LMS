// src/components/ProtectedRoute.jsx
import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ roleRequired, children }) => {
  const [isAuthChecked, setIsAuthChecked] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("role");

    if (!token) {
      setIsAuthorized(false);
      setIsAuthChecked(true);
      return;
    }

    if (roleRequired) {
      if (Array.isArray(roleRequired)) {
        if (!roleRequired.includes(userRole)) {
          setIsAuthorized(false);
          setIsAuthChecked(true);
          return;
        }
      } else if (userRole !== roleRequired) {
        setIsAuthorized(false);
        setIsAuthChecked(true);
        return;
      }
    }

    setIsAuthorized(true);
    setIsAuthChecked(true);
  }, [roleRequired]);

  if (!isAuthChecked) {
    // Optionally show a loading spinner or blank while checking auth
    return null; 
  }

  if (!isAuthorized) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
