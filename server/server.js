import express from 'express';
import path from 'path';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import connectDB from './config/mongodb.js';

// Load environment variables
dotenv.config();
import userRouter from './routes/userRoutes.js';
import enrollmentRoutes from './routes/enrollmentRoutes.js';
import courseRoutes from './routes/courseRoutes.js';

const app = express();
const port = process.env.PORT || 4000;

connectDB();

// Security
app.use(helmet());

// CORS
const allowedOrigins = [
  process.env.CLIENT_URL || 'http://localhost:5173',
  'http://localhost:5174'
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

// Rate limit
const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 2000 });
app.use('/api/user/login', apiLimiter);
app.use('/api/user/register', apiLimiter);

// Parsers
app.use(express.json({ limit: '1mb' }));

// Static
app.use('/uploads', express.static(path.join(path.resolve(), 'uploads')));

// Routes
app.use('/api/enrollments', enrollmentRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/user', userRouter);

app.get('/', (req, res) => {
  res.send("API Working");
});

app.listen(port, () => {
  console.log('Server started on port ' + port);
});
