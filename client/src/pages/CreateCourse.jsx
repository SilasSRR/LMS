// ====== client/src/pages/CreateCourse.jsx ======
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { backendUrl } from '../App';

const categories = [
  'Web Development',
  'Data Science',
  'Cybersecurity',
  'Cloud Computing',
  'DevOps',
  'Artificial Intelligence',
  'Machine Learning',
  'Mobile Development',
  'UI/UX Design',
  'Game Development',
  'Database Management',
  'Blockchain',
  'Software Testing',
  'Networking',
  'Programming Languages',
  'IT Project Management',
  'Big Data',
  'Internet of Things',
  'AR/VR',
  'Ethical Hacking'
];

const CreateCourse = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: categories[0],
    thumbnail: null,
    requirements: "",
    learningOutcomes: "",
    targetAudience: ""
  });
  
  const [lessons, setLessons] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const navigate = useNavigate();

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (field, file) => {
    setFormData(prev => ({ ...prev, [field]: file }));
  };

  const addLesson = () => {
    setLessons([...lessons, {
      title: "",
      description: "",
      videoFile: null,
      duration: "",
      resources: []
    }]);
  };

  const updateLesson = (index, field, value) => {
    const newLessons = [...lessons];
    newLessons[index] = { ...newLessons[index], [field]: value };
    setLessons(newLessons);
  };

  const removeLesson = (index) => {
    setLessons(lessons.filter((_, i) => i !== index));
  };

  const addMaterial = () => {
    setMaterials([...materials, {
      name: "",
      file: null,
      type: "document"
    }]);
  };

  const updateMaterial = (index, field, value) => {
    const newMaterials = [...materials];
    newMaterials[index] = { ...newMaterials[index], [field]: value };
    setMaterials(newMaterials);
  };

  const removeMaterial = (index) => {
    setMaterials(materials.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.title || !formData.description || !formData.price) {
      setErrorMsg("Please fill all required fields");
      return;
    }
    if (!formData.thumbnail) {
      setErrorMsg("Please upload a course thumbnail");
      return;
    }
    if (lessons.length === 0) {
      setErrorMsg("Please add at least one lesson");
      return;
    }

    // Check if all lessons have video files
    const lessonsWithoutVideos = lessons.filter(lesson => !lesson.videoFile);
    if (lessonsWithoutVideos.length > 0) {
      setErrorMsg("Please upload video files for all lessons");
      return;
    }

    setErrorMsg("");
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setErrorMsg("Please login to create a course");
        setLoading(false);
        return;
      }

      // Create FormData for file upload
      const formDataToSend = new FormData();
      
      // Add basic course information
      formDataToSend.append('title', formData.title);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('price', formData.price);
      formDataToSend.append('category', formData.category);
      
      // Add thumbnail
      formDataToSend.append('thumbnail', formData.thumbnail);
      
      // Add lessons data
      const lessonsData = lessons.map(lesson => ({
        title: lesson.title,
        description: lesson.description,
        duration: lesson.duration
      }));
      formDataToSend.append('lessons', JSON.stringify(lessonsData));
      
      // Add lesson video files
      lessons.forEach((lesson, index) => {
        if (lesson.videoFile) {
          formDataToSend.append('lessonVideos', lesson.videoFile);
        }
      });

      // Send to API
      const response = await fetch(`${backendUrl}/api/courses/create`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formDataToSend
      });

      const data = await response.json();

      if (data.success) {
        setSuccessMsg("Course created successfully!");
        setTimeout(() => navigate("/teacher-dashboard"), 1500);
      } else {
        setErrorMsg(data.message || "Failed to create course");
      }
    } catch (error) {
      console.error('Course creation error:', error);
      setErrorMsg("Error creating course: " + error.message);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Create New Course</h1>
          <p className="text-gray-400">Share your knowledge and help students learn</p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 bg-red-900 border border-red-700 rounded-lg">
            <p className="text-red-200">{errorMsg}</p>
          </div>
        )}
        
        {successMsg && (
          <div className="mb-6 p-4 bg-green-900 border border-green-700 rounded-lg">
            <p className="text-green-200">{successMsg}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Information */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-6">Basic Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Course Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleInputChange("title", e.target.value)}
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter course title"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Category *</label>
                <select
                  value={formData.category}
                  onChange={(e) => handleInputChange("category", e.target.value)}
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Price (USD) *</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => handleInputChange("price", e.target.value)}
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="0.00"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Target Audience</label>
                <input
                  type="text"
                  value={formData.targetAudience}
                  onChange={(e) => handleInputChange("targetAudience", e.target.value)}
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Beginners, Intermediate, Advanced"
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium mb-2">Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                rows={4}
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Describe what students will learn in this course..."
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div>
                <label className="block text-sm font-medium mb-2">Requirements</label>
                <textarea
                  value={formData.requirements}
                  onChange={(e) => handleInputChange("requirements", e.target.value)}
                  rows={3}
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="What students need to know before starting..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Learning Outcomes</label>
                <textarea
                  value={formData.learningOutcomes}
                  onChange={(e) => handleInputChange("learningOutcomes", e.target.value)}
                  rows={3}
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="What students will be able to do after completing..."
                />
              </div>
            </div>
          </div>

          {/* Course Thumbnail */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-6">Course Thumbnail</h2>
            
            <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center">
              {formData.thumbnail ? (
                <div>
                  <img
                    src={URL.createObjectURL(formData.thumbnail)}
                    alt="Thumbnail preview"
                    className="mx-auto max-w-xs rounded-lg mb-4"
                  />
                  <button
                    type="button"
                    onClick={() => handleFileChange("thumbnail", null)}
                    className="text-red-400 hover:text-red-300"
                  >
                    Remove Image
                  </button>
                </div>
              ) : (
                <div>
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <p className="mt-2 text-sm text-gray-400">Upload a course thumbnail</p>
                  <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>
                </div>
              )}
              
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileChange("thumbnail", e.target.files[0])}
                className="hidden"
                id="thumbnail-upload"
                required
              />
              <label
                htmlFor="thumbnail-upload"
                className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 cursor-pointer"
              >
                Choose File
              </label>
            </div>
          </div>

          {/* Lessons */}
          <div className="bg-gray-800 rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold">Course Lessons</h2>
              <button
                type="button"
                onClick={addLesson}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition"
              >
                + Add Lesson
              </button>
            </div>

            {lessons.map((lesson, index) => (
              <div key={index} className="border border-gray-600 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium">Lesson {index + 1}</h3>
                  <button
                    type="button"
                    onClick={() => removeLesson(index)}
                    className="text-red-400 hover:text-red-300"
                  >
                    Remove
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Lesson Title *</label>
                    <input
                      type="text"
                      value={lesson.title}
                      onChange={(e) => updateLesson(index, "title", e.target.value)}
                      className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter lesson title"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Duration (minutes)</label>
                    <input
                      type="number"
                      min="1"
                      value={lesson.duration}
                      onChange={(e) => updateLesson(index, "duration", e.target.value)}
                      className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="30"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-medium mb-2">Lesson Description</label>
                  <textarea
                    value={lesson.description}
                    onChange={(e) => updateLesson(index, "description", e.target.value)}
                    rows={2}
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Brief description of this lesson..."
                  />
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-medium mb-2">Video File *</label>
                  <div className="border-2 border-dashed border-gray-600 rounded-lg p-4 text-center">
                    {lesson.videoFile ? (
                      <div>
                        <p className="text-green-400 mb-2">✓ {lesson.videoFile.name}</p>
                        <button
                          type="button"
                          onClick={() => updateLesson(index, "videoFile", null)}
                          className="text-red-400 hover:text-red-300 text-sm"
                        >
                          Remove Video
                        </button>
                      </div>
                    ) : (
                      <div>
                        <svg className="mx-auto h-8 w-8 text-gray-400 mb-2" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                          <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <p className="text-sm text-gray-400">Upload lesson video</p>
                        <p className="text-xs text-gray-500">MP4, MOV up to 100MB</p>
                      </div>
                    )}
                    
                    <input
                      type="file"
                      accept="video/*"
                      onChange={(e) => updateLesson(index, "videoFile", e.target.files[0])}
                      className="hidden"
                      id={`video-upload-${index}`}
                      required
                    />
                    <label
                      htmlFor={`video-upload-${index}`}
                      className="mt-2 inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 cursor-pointer"
                    >
                      Choose Video
                    </label>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Materials */}
          <div className="bg-gray-800 rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold">Additional Materials</h2>
              <button
                type="button"
                onClick={addMaterial}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg font-medium transition"
              >
                + Add Material
              </button>
            </div>

            {materials.map((material, index) => (
              <div key={index} className="border border-gray-600 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium">Material {index + 1}</h3>
                  <button
                    type="button"
                    onClick={() => removeMaterial(index)}
                    className="text-red-400 hover:text-red-300"
                  >
                    Remove
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Material Name</label>
                    <input
                      type="text"
                      value={material.name}
                      onChange={(e) => updateMaterial(index, "name", e.target.value)}
                      className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., Course Notes, Assignment Template"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">File</label>
                    <input
                      type="file"
                      onChange={(e) => updateMaterial(index, "file", e.target.files[0])}
                      className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={() => navigate("/teacher-dashboard")}
              className="px-6 py-3 bg-gray-600 hover:bg-gray-700 rounded-lg font-medium transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className={`px-6 py-3 rounded-lg font-medium transition ${
                loading 
                  ? "bg-gray-500 cursor-not-allowed" 
                  : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {loading ? "Creating Course..." : "Create Course"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCourse;
