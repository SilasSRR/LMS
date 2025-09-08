import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import AdminDashboard from './pages/AdminDashboard';
import CourseDetail from './pages/CourseDetail';
import CreateCourse from './pages/CreateCourse';
import Profile from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import AuthInitializer from './components/AuthInitializer';

export const backendUrl = 'http://localhost:4000';

function App() {
  return (
    <Router>
      <AuthInitializer />
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login redirectToHome={true} />} />
          <Route path="/register" element={<Register redirectToHome={true} />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          
          {/* Protected Routes */}
          <Route path="/student-dashboard" element={
            <ProtectedRoute roleRequired="student">
              <StudentDashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/teacher-dashboard" element={
            <ProtectedRoute roleRequired="teacher">
              <TeacherDashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/admin-dashboard" element={
            <ProtectedRoute roleRequired="admin">
              <AdminDashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/create-course" element={
            <ProtectedRoute roleRequired="teacher">
              <CreateCourse />
            </ProtectedRoute>
          } />
          
          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
