import multer from 'multer';
import path from 'path';

// Storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    if (file.fieldname === 'thumbnail') {
      cb(null, 'uploads/thumbnails/');
    } else if (file.fieldname === 'lessonVideos') {
      cb(null, 'uploads/videos/');
    } else if (file.fieldname === 'profileImage') {
      cb(null, 'uploads/profiles/');
    }
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + '-' + file.fieldname + ext);
  }
});

// File filter to accept images/videos only
const fileFilter = (req, file, cb) => {
  if (file.fieldname === 'thumbnail') {
    // Accept images only
    if (!file.mimetype.startsWith('image/')) {
      return cb(new Error('Only image files allowed for thumbnail!'), false);
    }
  }
  if (file.fieldname === 'lessonVideos') {
    // Accept videos only
    if (!file.mimetype.startsWith('video/')) {
      return cb(new Error('Only video files allowed for lessons!'), false);
    }
  }
  cb(null, true);
};

const upload = multer({ storage, fileFilter });

export default upload;
