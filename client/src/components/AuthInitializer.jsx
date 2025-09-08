import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { backendUrl } from "../App";

const AuthInitializer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const checkToken = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await fetch(`${backendUrl}/api/user/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        if (data.success) {
          const role = data.user.role;
          // Update localStorage with fresh user data
          localStorage.setItem("role", role);
          localStorage.setItem("name", data.user.name);
          if (data.user.profileImage) localStorage.setItem("profileImage", data.user.profileImage);
          
          // Only redirect if not already on a dashboard or a protected route
          if (location.pathname === "/login" || location.pathname === "/register" || location.pathname === "/") {
            if (role === "admin") {
              navigate("/admin-dashboard");
            } else if (role === "teacher") {
              navigate("/teacher-dashboard");
            } else {
              navigate("/student-dashboard");
            }
          }
        } else {
          localStorage.removeItem("token");
          localStorage.removeItem("role");
          localStorage.removeItem("name");
          localStorage.removeItem("profileImage");
        }
      } catch (err) {
        console.error("Auth check failed:", err);
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("name");
        localStorage.removeItem("profileImage");
      }
    };

    checkToken();
  }, [navigate, location]);

  return null;
};

export default AuthInitializer;
