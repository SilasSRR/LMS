// ====== client/src/pages/Home.jsx ======
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { backendUrl } from '../App';

// Sample courses created by Silas Shrestha
const sampleCourses = [
  {
    id: 1,
    title: "Web Development Bootcamp",
    description: "Learn HTML, CSS, JavaScript, React, and Node.js from scratch. Build real-world projects and become a full-stack developer.",
    image: "/course-img/webdev.jpg",
    price: 49.99,
    instructor: "Silas Shrestha",
    rating: 4.8,
    students: 156,
    lessons: 12,
    category: "Web Development"
  },
  {
    id: 2,
    title: "Data Science Masterclass",
    description: "Master Python, Machine Learning, AI, and Data Analysis. Learn to work with real datasets and build ML models.",
    image: "/course-img/DataScie.jpg",
    price: 79.99,
    instructor: "Silas Shrestha",
    rating: 4.9,
    students: 89,
    lessons: 18,
    category: "Data Science"
  },
  {
    id: 3,
    title: "Graphic Design Basics",
    description: "Learn Photoshop, Illustrator, and Figma. Create stunning designs, logos, and digital artwork.",
    image: "/course-img/Graphics.jpg",
    price: 39.99,
    instructor: "Silas Shrestha",
    rating: 4.7,
    students: 234,
    lessons: 10,
    category: "Graphic Design"
  },
  {
    id: 4,
    title: "Cybersecurity Essentials",
    description: "Learn network security, ethical hacking, and threat protection. Secure systems and protect against cyber attacks.",
    image: "/course-img/cyber.jpg",
    price: 59.99,
    instructor: "Silas Shrestha",
    rating: 4.6,
    students: 67,
    lessons: 15,
    category: "Cybersecurity"
  },
  {
    id: 5,
    title: "Cloud Computing with AWS",
    description: "Master AWS services, cloud architecture, and deployment strategies. Build scalable cloud solutions.",
    image: "/course-img/cloud.jpg",
    price: 54.99,
    instructor: "Silas Shrestha",
    rating: 4.5,
    students: 123,
    lessons: 14,
    category: "Cloud Computing"
  },
  {
    id: 6,
    title: "Mobile App Development",
    description: "Learn Android, iOS, and React Native development. Create mobile apps for multiple platforms.",
    image: "/course-img/mobileapp.jpg",
    price: 44.99,
    instructor: "Silas Shrestha",
    rating: 4.4,
    students: 98,
    lessons: 16,
    category: "Mobile Development"
  }
];

const Home = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCourses = async () => {
      try {
        // First try to fetch from API
        const response = await fetch(`${backendUrl}/api/courses`);
        if (response.ok) {
          const data = await response.json();
          if (data.success && data.courses.length > 0) {
            // Transform API courses to match expected format
            const apiCourses = data.courses.map(course => ({
              id: course._id,
              title: course.title,
              description: course.description,
              image: course.thumbnail || '/course-img/default.jpg',
              price: course.price,
              instructor: course.createdBy?.name || 'Instructor',
              rating: 4.5, // Default rating
              students: 0, // Default student count
              lessons: course.lessons?.length || 0,
              category: 'Course' // Default category
            }));
            setCourses(apiCourses);
            setLoading(false);
            return;
          }
        }
        
        // Fallback to sample courses if API fails
        const createdCourses = JSON.parse(localStorage.getItem('createdCourses') || '[]');
        const allCourses = [...sampleCourses, ...createdCourses];
        setCourses(allCourses);
      } catch (error) {
        console.error('Error loading courses:', error);
        setCourses(sampleCourses);
      } finally {
        setLoading(false);
      }
    };

    loadCourses();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading courses...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Learn from the Best</h1>
          <p className="text-xl text-blue-200 mb-8">
            Discover high-quality courses created by expert instructors
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-blue-200">
            <span>✓ 500+ Students Enrolled</span>
            <span>✓ 4.8 Average Rating</span>
            <span>✓ Lifetime Access</span>
          </div>
        </div>
      </div>

      {/* Featured Instructor */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="bg-gray-800 rounded-lg p-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold">SS</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold">Silas Shrestha</h2>
              <p className="text-gray-400">Expert Instructor & Full-Stack Developer</p>
              <div className="flex items-center gap-4 mt-2 text-sm">
                <span className="text-yellow-400">★ 4.8 Rating</span>
                <span className="text-gray-400">• {courses.length} Courses</span>
                <span className="text-gray-400">• {courses.reduce((sum, course) => sum + course.students, 0)} Students</span>
              </div>
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-6">Featured Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map(course => (
              <motion.div
                key={course.id}
                whileHover={{ y: -5 }}
                className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="relative">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <span className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                      {course.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-yellow-400 text-sm">★ {course.rating}</span>
                    <span className="text-gray-400 text-sm">{course.students} students</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2 line-clamp-2">{course.title}</h3>
                  <p className="text-gray-300 text-sm mb-4 line-clamp-2">{course.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                    <span>{course.lessons} lessons</span>
                    <span>By {course.instructor}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-green-400 font-bold text-xl">${course.price}</span>
                    <Link to={`/courses/${course.id}`}>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-medium transition"
                      >
                        View Course
                      </motion.button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center py-12">
          <h3 className="text-2xl font-bold mb-4">Ready to Start Learning?</h3>
          <p className="text-gray-400 mb-6">Join thousands of students already learning with us</p>
          <Link to="/login">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-8 rounded-lg font-semibold text-lg transition"
            >
              Get Started Today
            </motion.button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;