import express from 'express';
import { 
  loginUser, 
  registerUser, 
  getMe,
  getDashboardStats,
  getAllUsers,
  deleteUser,
  getAllCourses,
  deleteCourse,
  getAllEnrollments
} from '../controllers/userControllers.js';
import { protect, authorizeRoles } from '../middlewares/userMiddlewares.js';


const userRouter = express.Router();

// Register + Login
userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);

// 🔐 Token verification + user info for persistence
userRouter.get('/me', protect, getMe);

// 🧑‍🏫 Teacher-only route to create course
userRouter.post('/create-course', protect, authorizeRoles('teacher'), (req, res) => {
  res.json({ success: true, message: `Course created by ${req.user.name} (${req.user.role})` });
});

// 🔐 Admin-only routes
userRouter.get('/admin/dashboard-stats', protect, authorizeRoles('admin'), getDashboardStats);
userRouter.get('/admin/users', protect, authorizeRoles('admin'), getAllUsers);
userRouter.delete('/admin/users/:userId', protect, authorizeRoles('admin'), deleteUser);
userRouter.get('/admin/courses', protect, authorizeRoles('admin'), getAllCourses);
userRouter.delete('/admin/courses/:courseId', protect, authorizeRoles('admin'), deleteCourse);
userRouter.get('/admin/enrollments', protect, authorizeRoles('admin'), getAllEnrollments);

export default userRouter;
