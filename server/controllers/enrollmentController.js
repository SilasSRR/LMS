import Enrollment from '../models/enrollmentModels.js';
import Course from '../models/courseModels.js';

export const getEnrolledCourses = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user._id }).populate('course');
    const courses = enrollments.map(enroll => enroll.course);
    res.json({ success: true, courses });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to load enrolled courses' });
  }
};

export const enrollInCourse = async (req, res) => {
  try {
    const { courseId } = req.body;
    if (!courseId) {
      return res.status(400).json({ success: false, message: 'Course ID is required' });
    }

    // Check if already enrolled
    const existing = await Enrollment.findOne({ student: req.user._id, course: courseId });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Already enrolled in this course' });
    }

    // TODO: Validate payment here or from payment webhook

    const enrollment = new Enrollment({
      student: req.user._id,
      course: courseId,
    });

    await enrollment.save();

    res.json({ success: true, message: 'Enrollment successful' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Enrollment failed' });
  }
};
