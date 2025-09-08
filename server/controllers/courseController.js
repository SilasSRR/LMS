import Course from '../models/courseModels.js';

export const createCourse = async (req, res) => {
  try {
    const { title, description, price, lessons } = req.body;

    // lessons will be sent as JSON string, parse it
    const lessonsData = lessons ? JSON.parse(lessons) : [];

    // Files uploaded by multer
    const thumbnailFile = req.files['thumbnail'] ? req.files['thumbnail'][0] : null;
    const lessonVideoFiles = req.files['lessonVideos'] || [];

    if (!thumbnailFile) {
      return res.status(400).json({ success: false, message: 'Thumbnail is required' });
    }

    // Map videos to lessons
    const lessonsWithVideos = lessonsData.map((lesson, index) => {
      return {
        title: lesson.title,
        videoUrl: lessonVideoFiles[index] ? `/uploads/videos/${lessonVideoFiles[index].filename}` : '',
      };
    });

    const newCourse = new Course({
      title,
      description,
      price,
      thumbnail: `/uploads/thumbnails/${thumbnailFile.filename}`,
      lessons: lessonsWithVideos,
      createdBy: req.user._id,
    });

    await newCourse.save();

    res.status(201).json({ success: true, message: 'Course created successfully', course: newCourse });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error while creating course' });
  }
};

export const getTeacherCourses = async (req, res) => {
  try {
    const courses = await Course.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, courses });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to fetch courses' });
  }
};

export const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    res.json({ success: true, courses });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to fetch courses' });
  }
};

export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('createdBy', 'name email');
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }
    res.json({ success: true, course });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to fetch course' });
  }
};

