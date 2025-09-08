// ====== client/src/components/Navbar.jsx (UPDATED) ======
import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  RiSearch2Line,
  RiShoppingCartLine,
  RiMenu3Line,
} from 'react-icons/ri';
import { FaTimes } from 'react-icons/fa';
import { backendUrl } from '../App';

const CourseCategories = [
  'Web Development', 'Web Designing', 'Graphic Design Basics',
  'AI for Beginners', 'Ethical Hacking', 'Full Stack Development',
  'Mobile App Development', 'Python for Everybody', 'Data Science Masterclass',
  'Blockchain Basics', 'Cloud Computing with AWS', 'Cybersecurity Essentials',
  'Machine Learning Projects', 'UI/UX Design Principles', 'Game Development with Unity',
  'Database Management',
];

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [user, setUser] = useState(null);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const searchRef = useRef(null);
  const profileRef = useRef(null);
  const navigate = useNavigate();

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    setSearchQuery("");
  };
  const toggleProfileDropdown = () => setProfileDropdownOpen(prev => !prev);

  // Check if user is logged in and fetch user data
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("role");
    const nameFromStorage = localStorage.getItem("name");
    
    if (token) {
      // Try to fetch user data from API
      const fetchUser = async () => {
        try {
          const res = await fetch(`${backendUrl}/api/user/me`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          const data = await res.json();
          if (data.success) {
            setUser(data.user);
            if (data.user.name) localStorage.setItem("name", data.user.name);
          } else {
            setUser({
              name: nameFromStorage || "User",
              role: userRole || "student",
              email: "user@example.com"
            });
          }
        } catch{
          setUser({
            name: nameFromStorage || "User",
            role: userRole || "student",
            email: "user@example.com"
          });
        } finally {
          setLoading(false);
        }
      };
      fetchUser();
    } else {
      setLoading(false);
    }
  }, []);

  // Close search and profile dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
        setSearchQuery("");
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    localStorage.removeItem("profileImage");
    setUser(null);
    setProfileDropdownOpen(false);
    navigate("/login");
  };

  // Navigate to dashboard based on role
  const goToDashboard = () => {
    if (user?.role === 'admin') {
      navigate('/admin-dashboard');
    } else if (user?.role === 'teacher') {
      navigate('/teacher-dashboard');
    } else {
      navigate('/student-dashboard');
    }
    setProfileDropdownOpen(false);
  };

  const filteredCourses = CourseCategories.filter(course =>
    course.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Check if user is logged in (has token)
  const isLoggedIn = localStorage.getItem("token") || user;

  return (
    <>
      <nav className="flex items-center justify-between px-6 py-2 bg-gray-900 text-white shadow-md">
        <Link to="/" className="flex items-center gap-2 text-2xl font-semibold">
          <img src={'/logos/VidSetu.png'} alt="VidSetu Logo" className="h-auto max-h-18 w-auto object-contain" />
        </Link>

        <div className="flex gap-4 items-center relative">
          {isSearchOpen ? (
            <div ref={searchRef} className="relative flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses..."
                autoFocus
                className="w-64 px-3 py-1 rounded text-white border border-gray-300 focus:outline-none"
              />
              <FaTimes onClick={toggleSearch} className="ml-2 text-white text-xl cursor-pointer" />

              {searchQuery.trim() !== "" && (
                <div className="absolute left-0 top-full mt-2 w-full bg-gray-800 text-white rounded shadow-lg p-2 z-50 max-h-60 overflow-auto">
                  <ul className="space-y-1">
                    {filteredCourses.length > 0 ? (
                      filteredCourses.map((course, index) => (
                        <li key={index}>
                          <Link
                            to={`/category/${course.replace(/\s+/g, "-").toLowerCase()}`}
                            className="block px-2 py-1 hover:bg-gray-700 rounded"
                            onClick={toggleSearch}
                          >
                            {course}
                          </Link>
                        </li>
                      ))
                    ) : (
                      <li className="text-sm text-gray-500 px-2">No results found</li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <>
              <button onClick={toggleSearch} aria-label="Search courses">
                <RiSearch2Line className="text-xl" />
              </button>
              <Link to="/cart" aria-label="Shopping Cart">
                <RiShoppingCartLine className="text-xl" />
              </Link>
            </>
          )}

          {/* Profile Dropdown */}
          {isLoggedIn && !loading ? (
            <div ref={profileRef} className="relative">
              <button
                onClick={toggleProfileDropdown}
                className="focus:outline-none flex items-center gap-2 hover:bg-gray-800 px-2 py-1 rounded-lg transition"
                aria-haspopup="true"
                aria-expanded={profileDropdownOpen}
              >
                {user?.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt="Profile"
                    className="w-8 h-8 rounded-full object-cover border-2 border-white"
                  />
                ) : (
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">
                    {user?.name?.charAt(0)?.toUpperCase() || "U"}
                  </div>
                )}
                <span className="hidden md:block text-sm">{user?.name || "User"}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {profileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white text-black rounded-lg shadow-xl z-50 border border-gray-200">
                  {/* User Info */}
                  <div className="px-4 py-3 border-b border-gray-200">
                    <p className="text-sm font-semibold">{user?.name || "User"}</p>
                    <p className="text-xs text-gray-500 capitalize">{user?.role || "student"}</p>
                  </div>
                  
                  {/* Menu Items */}
                  <div className="py-1">
                    <button
                      onClick={goToDashboard}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h4a2 2 0 012 2v6H8V5z" />
                      </svg>
                      {user?.role === 'admin' ? 'Admin Dashboard' : 
                       user?.role === 'teacher' ? 'Teacher Dashboard' : 'Student Dashboard'}
                    </button>
                    
                    <Link 
                      to="#" 
                      className="block px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"
                      onClick={e => { e.preventDefault(); setProfileDropdownOpen(false); navigate('/profile'); }}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      Profile Settings
                    </Link>
                    
                    {user?.role === 'teacher' && (
                      <Link 
                        to="/create-course" 
                        className="block px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"
                        onClick={() => setProfileDropdownOpen(false)}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Create Course
                      </Link>
                    )}
                  </div>
                  
                  {/* Logout */}
                  <div className="border-t border-gray-200">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-red-50 text-red-600 flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : !loading ? (
            <Link to="/login" className="hover:underline px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition">
              Login
            </Link>
          ) : (
            <div className="w-8 h-8 bg-gray-700 rounded-full animate-pulse"></div>
          )}

          <button onClick={toggleSidebar} className="px-4 py-2 bg-gray-800 text-white rounded-lg shadow hover:bg-gray-700">
            {isSidebarOpen ? <FaTimes /> : <RiMenu3Line />}
          </button>
        </div>
      </nav>

      {/* Floating Sidebar Dropdown */}
      {isSidebarOpen && (
        <div className="absolute h-full right-0 mt-0 w-72 bg-gray-800 text-white rounded-2xl shadow-2xl border border-gray-300 z-50 p-5">
          <button onClick={toggleSidebar} className="absolute top-3 right-3 text-gray-400 hover:text-red-500">
            <FaTimes size={18} />
          </button>
          <h2 className="text-2xl font-semibold mb-4">Navigation</h2>
          <h3 className='text-lg text-indigo-800 font-semibold mb-4'>Course Categories</h3>
          <ul className="space-y-2">
            <li>
              <div className="mt-3 space-y-2 max-h-60 overflow-y-auto">
                {CourseCategories.map((category, index) => (
                  <div key={index} className="bg-indigo-100 hover:bg-indigo-200 text-indigo-800 px-4 py-2 rounded shadow-sm transition">
                    <Link to={`/category/${category.replace(/\s+/g, '-').toLowerCase()}`}>{category}</Link>
                  </div>
                ))}
              </div>
            </li>
          </ul>
        </div>
      )}
    </>
  );
};

export default Navbar;