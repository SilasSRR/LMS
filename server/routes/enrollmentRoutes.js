import express from 'express';
import { protect } from '../middlewares/userMiddlewares.js';
import { getEnrolledCourses, enrollInCourse } from '../controllers/enrollmentController.js'; // ✅ fixed

const router = express.Router();

router.get('/my-courses', protect, getEnrolledCourses);
router.post('/enroll', protect, enrollInCourse);

export default router;
