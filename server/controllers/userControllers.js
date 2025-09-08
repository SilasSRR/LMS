import validator from 'validator'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import userModel from '../models/userModels.js'
import courseModel from '../models/courseModels.js'
import enrollmentModel from '../models/enrollmentModels.js'


const createToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '7d' })
}

export const getMe = async (req, res) => {
  try {
    const user = await userModel.findById(req.user._id).select("-password");
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to load user" });
  }
};

const loginUser = async (req, res) => {
    try {
        const { name, email, password } = req.body

        const user = await userModel.findOne({ email })

        if (!user) {
            return res.json({ success: false, message: "User not found" })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (isMatch) {
            const token = createToken(user._id, user.role)
            res.json({ success: true, message: "Login Successful", token, user: { role: user.role, name: user.name, email: user.email, profileImage: user.profileImage } });

        } else {
            res.json({ success: false, message: "Incorrect password entered" })
        }

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }

}

const registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body; // include role

        const exists = await userModel.findOne({ email });
        if (exists) {
            return res.status(400).json({ success: false, message: "User already exists" });

        }

        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Invalid email address" });
        }

        if (password.length < 8) {
            return res.json({ success: false, message: "Password must be at least 8 characters" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new userModel({
            name, email, password: hashedPassword, role: role || 'student'
        });

        const user = await newUser.save();

        const token = createToken(user._id, user.role);
        res.status(201).json({ success: true, message: "User registered successfully", token, user: { role: user.role, name: user.name, email: user.email, profileImage: user.profileImage } });

    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ message: "Server error during signup" });
    }

}


// Admin Controller Functions
export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await userModel.countDocuments();
    const totalStudents = await userModel.countDocuments({ role: 'student' });
    const totalTeachers = await userModel.countDocuments({ role: 'teacher' });
    const totalCourses = await courseModel.countDocuments();
    const totalEnrollments = await enrollmentModel.countDocuments();
    
    // Calculate total revenue from enrollments
    const enrollments = await enrollmentModel.find().populate('course');
    const totalRevenue = enrollments.reduce((sum, enrollment) => {
      return sum + (enrollment.course?.price || 0);
    }, 0);

    const stats = {
      totalUsers,
      totalStudents,
      totalTeachers,
      totalCourses,
      totalEnrollments,
      totalRevenue
    };

    res.json({ success: true, stats });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch dashboard stats' });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await userModel.find().select('-password').sort({ createdAt: -1 });
    res.json({ success: true, users });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch users' });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Don't allow deleting the current admin user
    if (userId === req.user._id.toString()) {
      return res.status(400).json({ success: false, message: 'Cannot delete your own account' });
    }

    const user = await userModel.findByIdAndDelete(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Also delete any enrollments for this user
    await enrollmentModel.deleteMany({ student: userId });

    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ success: false, message: 'Failed to delete user' });
  }
};

export const getAllCourses = async (req, res) => {
  try {
    const courses = await courseModel.find()
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    res.json({ success: true, courses });
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch courses' });
  }
};

export const deleteCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    
    const course = await courseModel.findByIdAndDelete(courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    // Also delete any enrollments for this course
    await enrollmentModel.deleteMany({ course: courseId });

    res.json({ success: true, message: 'Course deleted successfully' });
  } catch (error) {
    console.error('Error deleting course:', error);
    res.status(500).json({ success: false, message: 'Failed to delete course' });
  }
};

export const getAllEnrollments = async (req, res) => {
  try {
    const enrollments = await enrollmentModel.find()
      .populate('student', 'name email')
      .populate('course', 'title price')
      .sort({ createdAt: -1 });
    res.json({ success: true, enrollments });
  } catch (error) {
    console.error('Error fetching enrollments:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch enrollments' });
  }
};

export { loginUser, registerUser }