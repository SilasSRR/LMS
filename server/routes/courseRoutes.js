import express from 'express';
import { createCourse, getCourseById, getTeacherCourses, getAllCourses } from '../controllers/courseController.js';
import { protect, authorizeRoles } from '../middlewares/userMiddlewares.js';
import upload from '../middlewares/uploadMiddleware.js';

const router = express.Router();

// Upload expects fields: 'thumbnail' (single), 'lessonVideos' (multiple)
router.post(
  '/create',
  protect,
  authorizeRoles('teacher'),
  upload.fields([
    { name: 'thumbnail', maxCount: 1 },
    { name: 'lessonVideos', maxCount: 20 },
  ]),
  createCourse
);

router.get('/', getAllCourses);
router.get('/my-courses', protect, authorizeRoles('teacher'), getTeacherCourses);
router.get('/:id', getCourseById);

export default router;
