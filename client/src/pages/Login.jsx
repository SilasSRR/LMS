import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { backendUrl } from '../App';

const Login = ({ redirectToHome }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${backendUrl}/api/user/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",  // <-- This line added to send cookies
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (data.success) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.user.role);
        localStorage.setItem("name", data.user.name);
        if (data.user.profileImage) localStorage.setItem("profileImage", data.user.profileImage);

        // Always redirect to home page after login
        if (redirectToHome) {
          navigate("/");
        } else {
          if (data.user.role === "admin") {
            navigate("/admin-dashboard");
          } else if (data.user.role === "teacher") {
            navigate("/teacher-dashboard");
          } else {
            navigate("/student-dashboard");
          }
        }

      } else {
        setError(data.message || "Invalid credentials.");
      }
    } catch (error) {
      setError(error.message || "An error occurred while submitting the form.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex items-center justify-center min-h-screen bg-gray-900'>
      <form
        onSubmit={handleSubmit}
        className='space-y-6 bg-gray-800 w-full max-w-md mx-auto mt-4 p-8 rounded-2xl shadow-lg'
      >
        <div className='text-center'>
          <p className='text-2xl font-bold text-white'>Login</p>
        </div>
        {error && <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded relative">{error}</div>}
        {/* Email input */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-4 py-3 border border-gray-100 rounded-md focus:outline-none focus:ring-green-500"
        />
        {/* Password input */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full px-4 py-3 border border-gray-100 rounded-md focus:outline-none focus:ring-green-500"
        />
        {/* Links */}
        <div className='flex justify-between text-sm text-white'>
          <p className='cursor-pointer hover:underline'>Forget password</p>
          <Link to="/register" className='hover:underline'>Create account</Link>
        </div>
        {/* Submit button */}
        <button
          type="submit"
          disabled={loading}
          className='w-full bg-green-900 hover:bg-green-800 text-white font-semibold py-3 rounded-md transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed'
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>
      </form>
    </div>
  );
};

export default Login;
