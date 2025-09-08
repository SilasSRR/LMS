import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { backendUrl } from '../App';

function Register({ redirectToHome }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${backendUrl}/api/user/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (data.success) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.user.role);
        localStorage.setItem("name", data.user.name);
        if (data.user.profileImage) localStorage.setItem("profileImage", data.user.profileImage);
        
        if (redirectToHome) {
          navigate('/');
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
        setError(data.message || "Registration failed");
      }
    } catch (err) {
      setError(err.message || "An error occurred during registration");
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
          <p className='text-2xl font-bold text-white'>Register</p>
        </div>
        {error && <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded relative">{error}</div>}
        
        <input
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-gray-100 rounded-md focus:outline-none focus:ring-green-500"
        />
        
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-gray-100 rounded-md focus:outline-none focus:ring-green-500"
        />
        
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-gray-100 rounded-md focus:outline-none focus:ring-green-500"
        />
        
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-100 rounded-md focus:outline-none focus:ring-green-500"
        >
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>
        
        <div className='flex justify-between text-sm text-white'>
          <Link to="/login" className='hover:underline'>Already have an account?</Link>
        </div>
        
        <button
          type="submit"
          disabled={loading}
          className='w-full bg-green-900 hover:bg-green-800 text-white font-semibold py-3 rounded-md transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed'
        >
          {loading ? "Creating Account..." : "Register"}
        </button>
      </form>
    </div>
  );
}

export default Register;
