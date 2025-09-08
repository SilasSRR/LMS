// ====== client/src/pages/CourseDetail.jsx ======
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { backendUrl } from '../App';

// Sample courses data (same as in Home.jsx)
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
    category: "Web Development",
    longDescription: "This comprehensive web development bootcamp will take you from complete beginner to a professional full-stack developer. You'll learn modern web technologies including HTML5, CSS3, JavaScript ES6+, React.js, Node.js, and MongoDB. By the end of this course, you'll have built multiple real-world projects and have the skills to create your own web applications.",
    requirements: "No prior programming experience required. Basic computer skills and a willingness to learn are all you need.",
    learningOutcomes: [
      "Build responsive websites with HTML, CSS, and JavaScript",
      "Create dynamic web applications with React.js",
      "Develop backend APIs with Node.js and Express",
      "Work with databases (MongoDB)",
      "Deploy applications to the web",
      "Understand modern web development practices"
    ],
    courseContent: [
      {
        title: "Introduction to Web Development",
        duration: "45 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Overview of web development, tools, and technologies"
      },
      {
        title: "HTML Fundamentals",
        duration: "60 minutes", 
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Learn HTML structure, elements, and semantic markup"
      },
      {
        title: "CSS Styling and Layout",
        duration: "75 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", 
        description: "Master CSS styling, flexbox, and grid layouts"
      },
      {
        title: "JavaScript Basics",
        duration: "90 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Learn JavaScript fundamentals and ES6+ features"
      },
      {
        title: "React.js Introduction",
        duration: "120 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Build your first React application"
      }
    ],
    materials: [
      "Course Notes (PDF)",
      "Project Source Code",
      "Cheat Sheets",
      "Practice Exercises"
    ]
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
    category: "Data Science",
    longDescription: "Dive deep into the world of data science with this comprehensive masterclass. You'll learn Python programming, statistical analysis, machine learning algorithms, and artificial intelligence concepts. Work with real-world datasets and build predictive models that can solve complex business problems.",
    requirements: "Basic mathematics and statistics knowledge. No programming experience required.",
    learningOutcomes: [
      "Master Python for data analysis",
      "Perform statistical analysis and hypothesis testing",
      "Build and evaluate machine learning models",
      "Create data visualizations and dashboards",
      "Understand AI and deep learning concepts",
      "Work with big data technologies"
    ],
    courseContent: [
      {
        title: "Python for Data Science",
        duration: "90 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Learn Python libraries: NumPy, Pandas, Matplotlib"
      },
      {
        title: "Data Cleaning and Preprocessing",
        duration: "75 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Handle missing data, outliers, and data transformation"
      },
      {
        title: "Statistical Analysis",
        duration: "120 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Descriptive and inferential statistics"
      },
      {
        title: "Machine Learning Fundamentals",
        duration: "150 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Supervised and unsupervised learning algorithms"
      }
    ],
    materials: [
      "Python Code Examples",
      "Dataset Files",
      "Statistical Formulas Sheet",
      "ML Model Templates"
    ]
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
    category: "Graphic Design",
    longDescription: "Master the fundamentals of graphic design with this comprehensive course. Learn to use industry-standard tools like Adobe Photoshop, Illustrator, and Figma to create professional designs, logos, and digital artwork. Develop your creative skills and build a strong portfolio.",
    requirements: "No prior design experience required. Basic computer skills needed.",
    learningOutcomes: [
      "Master Adobe Photoshop for image editing",
      "Create vector graphics with Illustrator",
      "Design user interfaces with Figma",
      "Understand color theory and typography",
      "Develop a professional design portfolio",
      "Apply design principles to real projects"
    ],
    courseContent: [
      {
        title: "Introduction to Design Principles",
        duration: "60 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Learn fundamental design principles and color theory"
      },
      {
        title: "Adobe Photoshop Basics",
        duration: "90 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Master essential Photoshop tools and techniques"
      },
      {
        title: "Logo Design with Illustrator",
        duration: "120 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Create professional logos and vector graphics"
      },
      {
        title: "UI/UX Design with Figma",
        duration: "100 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Design user interfaces and prototypes"
      }
    ],
    materials: [
      "Design Templates",
      "Color Palette Guide",
      "Typography Resources",
      "Project Files"
    ]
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
    category: "Cybersecurity",
    longDescription: "Protect yourself and your organization from cyber threats with this comprehensive cybersecurity course. Learn about network security, ethical hacking, threat detection, and security best practices. Understand how to secure systems and respond to security incidents.",
    requirements: "Basic computer and networking knowledge. No prior security experience required.",
    learningOutcomes: [
      "Understand cybersecurity fundamentals",
      "Implement network security measures",
      "Perform ethical hacking and penetration testing",
      "Detect and respond to security threats",
      "Secure web applications and systems",
      "Follow security best practices and compliance"
    ],
    courseContent: [
      {
        title: "Cybersecurity Fundamentals",
        duration: "75 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Introduction to cybersecurity concepts and threats"
      },
      {
        title: "Network Security",
        duration: "90 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Secure network infrastructure and protocols"
      },
      {
        title: "Ethical Hacking",
        duration: "120 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Learn penetration testing and vulnerability assessment"
      },
      {
        title: "Security Incident Response",
        duration: "100 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Handle security incidents and breaches"
      }
    ],
    materials: [
      "Security Tools Guide",
      "Vulnerability Assessment Templates",
      "Incident Response Procedures",
      "Security Checklists"
    ]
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
    category: "Cloud Computing",
    longDescription: "Learn cloud computing with Amazon Web Services (AWS). Master core AWS services, cloud architecture patterns, and deployment strategies. Build scalable, reliable, and cost-effective cloud solutions for modern applications.",
    requirements: "Basic IT knowledge. No prior cloud experience required.",
    learningOutcomes: [
      "Understand cloud computing concepts",
      "Master core AWS services (EC2, S3, RDS)",
      "Design scalable cloud architectures",
      "Deploy applications to AWS",
      "Implement security and monitoring",
      "Optimize costs and performance"
    ],
    courseContent: [
      {
        title: "Introduction to Cloud Computing",
        duration: "60 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Cloud computing fundamentals and AWS overview"
      },
      {
        title: "AWS Core Services",
        duration: "120 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "EC2, S3, VPC, and other essential services"
      },
      {
        title: "Cloud Architecture Design",
        duration: "90 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Design scalable and reliable cloud architectures"
      },
      {
        title: "Deployment and DevOps",
        duration: "100 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "CI/CD pipelines and automated deployment"
      }
    ],
    materials: [
      "AWS Account Setup Guide",
      "Architecture Templates",
      "Deployment Scripts",
      "Cost Optimization Guide"
    ]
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
    category: "Mobile Development",
    longDescription: "Build mobile applications for Android and iOS platforms. Learn native development with Java/Kotlin and Swift, as well as cross-platform development with React Native. Create engaging mobile experiences and publish apps to app stores.",
    requirements: "Basic programming knowledge. No mobile development experience required.",
    learningOutcomes: [
      "Develop Android apps with Java/Kotlin",
      "Create iOS apps with Swift",
      "Build cross-platform apps with React Native",
      "Implement mobile UI/UX best practices",
      "Integrate APIs and databases",
      "Publish apps to app stores"
    ],
    courseContent: [
      {
        title: "Mobile Development Fundamentals",
        duration: "75 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Introduction to mobile development concepts"
      },
      {
        title: "Android Development",
        duration: "120 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Build Android apps with Java and Kotlin"
      },
      {
        title: "iOS Development",
        duration: "120 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Create iOS apps with Swift and SwiftUI"
      },
      {
        title: "React Native Cross-Platform",
        duration: "100 minutes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        description: "Build apps for both platforms with React Native"
      }
    ],
    materials: [
      "Development Environment Setup",
      "App Templates",
      "API Integration Examples",
      "App Store Guidelines"
    ]
  }
  // Add more courses as needed...
];

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [enrollStatus, setEnrollStatus] = useState('');
  const [enrolling, setEnrolling] = useState(false);
  const [activeLesson, setActiveLesson] = useState(0);
  const [isEnrolled, setIsEnrolled] = useState(false);

  // Check if user is student and logged in
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('role');

  useEffect(() => {
    const fetchCourseData = async () => {
      try {
        // First try to fetch from API
        const response = await fetch(`${backendUrl}/api/courses/${id}`);
        if (response.ok) {
          const data = await response.json();
          if (data.success) {
            setCourse(data.course);
            
            // Check if user is already enrolled in this course
            if (token && userRole === 'student') {
              const enrollResponse = await fetch(`${backendUrl}/api/enrollments/my-courses`, {
                headers: {
                  'Authorization': `Bearer ${token}`,
                  'Content-Type': 'application/json'
                }
              });
              
              if (enrollResponse.ok) {
                const enrollData = await enrollResponse.json();
                if (enrollData.success) {
                  const alreadyEnrolled = enrollData.courses.some(enrolledCourse => enrolledCourse._id === data.course._id);
                  setIsEnrolled(alreadyEnrolled);
                }
              }
            }
            setLoading(false);
            return;
          }
        }
        
        // Fallback to sample data if API fails
        const foundCourse = sampleCourses.find(c => c.id === parseInt(id));
        if (foundCourse) {
          setCourse(foundCourse);
          
          // Check if user is already enrolled in this course (localStorage fallback)
          if (token && userRole === 'student') {
            const enrolledCourses = JSON.parse(localStorage.getItem('enrolledCourses') || '[]');
            const alreadyEnrolled = enrolledCourses.some(enrolledCourse => enrolledCourse.id === foundCourse.id);
            setIsEnrolled(alreadyEnrolled);
          }
        } else {
          setError('Course not found');
        }
        setLoading(false);
      } catch (error) {
        console.error('Error fetching course:', error);
        setError('Failed to load course details');
        setLoading(false);
      }
    };

    fetchCourseData();
  }, [id, token, userRole]);

  const handleEnroll = async () => {
    if (!token || userRole !== 'student') {
      navigate('/login');
      return;
    }
    
    // Check if already enrolled
    if (isEnrolled) {
      setEnrollStatus('You are already enrolled in this course!');
      return;
    }
    
    setEnrolling(true);
    setEnrollStatus('');
    
    try {
      // Try API enrollment first
      const response = await fetch(`${backendUrl}/api/enrollments/enroll`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ courseId: course._id || course.id })
      });
      
      const data = await response.json();
      
      if (data.success) {
        setIsEnrolled(true);
        setEnrollStatus('Enrollment successful! You can now access all course materials.');
      } else {
        setEnrollStatus(data.message || 'Enrollment failed. Please try again.');
      }
    } catch (error) {
      console.error('Enrollment error:', error);
      
      // Fallback to localStorage for sample courses
      if (course.id) {
        const enrolledCourse = {
          id: course.id,
          title: course.title,
          description: course.description,
          price: course.price,
          category: course.category,
          instructor: course.instructor,
          image: course.image,
          progress: 0,
          lastAccessed: new Date().toISOString().split('T')[0]
        };
        
        const existingEnrollments = JSON.parse(localStorage.getItem('enrolledCourses') || '[]');
        existingEnrollments.push(enrolledCourse);
        localStorage.setItem('enrolledCourses', JSON.stringify(existingEnrollments));
        
        setIsEnrolled(true);
        setEnrollStatus('Enrollment successful! You can now access all course materials.');
      } else {
        setEnrollStatus('Enrollment failed. Please try again.');
      }
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-white text-xl">Loading course details...</div>
    </div>
  );
  
  if (error) return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-white text-xl">{error}</div>
    </div>
  );
  
  if (!course) return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-white text-xl">Course not found</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-2/3">
              <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-xl text-blue-200 mb-6">{course.description}</p>
              <div className="flex items-center gap-6 text-sm">
                <span className="text-yellow-400">★ {course.rating}</span>
                <span>{course.students} students enrolled</span>
                <span>{course.lessons} lessons</span>
                <span className="bg-blue-600 px-2 py-1 rounded">{course.category}</span>
              </div>
            </div>
            <div className="md:w-1/3">
              <div className="bg-gray-800 p-6 rounded-lg">
                <h3 className="text-2xl font-bold text-green-400 mb-4">${course.price}</h3>
                {userRole === 'student' ? (
                  isEnrolled ? (
                    <div className="space-y-3">
                      <button className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-semibold transition cursor-not-allowed" disabled>
                        ✓ Already Enrolled
                      </button>
                      <Link to="/student-dashboard">
                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition">
                          Go to My Courses
                        </button>
                      </Link>
                    </div>
                  ) : (
                    <button
                      className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-semibold transition"
                      onClick={handleEnroll}
                      disabled={enrolling}
                    >
                      {enrolling ? 'Enrolling...' : 'Enroll Now'}
                    </button>
                  )
                ) : (
                  <Link to={token ? "/teacher-dashboard" : "/login"}>
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition">
                      {token ? 'Go to Dashboard' : 'Login to Enroll'}
                    </button>
                  </Link>
                )}
                {enrollStatus && (
                  <div className="mt-4 p-3 rounded-lg text-sm text-center">
                    {enrollStatus.includes('already enrolled') ? (
                      <p className="text-yellow-300">⚠️ {enrollStatus}</p>
                    ) : enrollStatus.includes('successful') ? (
                      <p className="text-green-300">✅ {enrollStatus}</p>
                    ) : (
                      <p className="text-blue-300">{enrollStatus}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Course Description */}
            <div className="bg-gray-800 rounded-lg p-6 mb-6">
              <h2 className="text-2xl font-bold mb-4">About This Course</h2>
              <p className="text-gray-300 leading-relaxed">{course.longDescription}</p>
            </div>

            {/* Requirements */}
            <div className="bg-gray-800 rounded-lg p-6 mb-6">
              <h2 className="text-2xl font-bold mb-4">Requirements</h2>
              <p className="text-gray-300">{course.requirements}</p>
            </div>

            {/* Learning Outcomes */}
            <div className="bg-gray-800 rounded-lg p-6 mb-6">
              <h2 className="text-2xl font-bold mb-4">What You'll Learn</h2>
              <ul className="space-y-2">
                {course.learningOutcomes.map((outcome, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-green-400 mt-1">✓</span>
                    <span className="text-gray-300">{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Course Content */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-4">Course Content</h2>
              <div className="space-y-4">
                {course.courseContent.map((lesson, index) => (
                  <div key={index} className="border border-gray-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">{lesson.title}</h3>
                      <span className="text-sm text-gray-400">{lesson.duration}</span>
                    </div>
                    <p className="text-gray-300 text-sm mb-3">{lesson.description}</p>
                    {index === activeLesson && (
                      <div className="mt-4">
                        <iframe
                          width="100%"
                          height="315"
                          src={lesson.videoUrl}
                          title={lesson.title}
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="rounded-lg"
                        ></iframe>
                      </div>
                    )}
                    <button
                      onClick={() => setActiveLesson(index)}
                      className="text-blue-400 hover:text-blue-300 text-sm"
                    >
                      {index === activeLesson ? 'Hide Video' : 'Watch Video'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Course Materials */}
            <div className="bg-gray-800 rounded-lg p-6 mb-6">
              <h3 className="text-xl font-bold mb-4">Course Materials</h3>
              <ul className="space-y-2">
                {course.materials.map((material, index) => (
                  <li key={index} className="flex items-center gap-2 text-gray-300">
                    <span className="text-blue-400">📄</span>
                    {material}
                  </li>
                ))}
              </ul>
            </div>

            {/* Instructor */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Instructor</h3>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">SS</span>
                </div>
                <div>
                  <p className="font-semibold">{course.instructor}</p>
                  <p className="text-sm text-gray-400">Expert Instructor</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
