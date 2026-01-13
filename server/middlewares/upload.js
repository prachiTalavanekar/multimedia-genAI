import multer from 'multer';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

// Configure storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, process.env.UPLOAD_PATH || './uploads');
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  }
});

// File filter
const fileFilter = (req, file, cb) => {
  // Allowed file types
  const allowedImageTypes = /jpeg|jpg|png|gif|webp/;
  const allowedVideoTypes = /mp4|avi|mov|wmv|flv|webm/;
  const allowed3DTypes = /obj|fbx|gltf|glb/;
  
  const extname = path.extname(file.originalname).toLowerCase();
  const mimetype = file.mimetype;

  // Check image files
  if (mimetype.startsWith('image/') && allowedImageTypes.test(extname.slice(1))) {
    return cb(null, true);
  }

  // Check video files
  if (mimetype.startsWith('video/') && allowedVideoTypes.test(extname.slice(1))) {
    return cb(null, true);
  }

  // Check 3D model files
  if (allowed3DTypes.test(extname.slice(1))) {
    return cb(null, true);
  }

  cb(new Error('Invalid file type. Only images, videos, and 3D models are allowed.'));
};

// Configure multer
const upload = multer({
  storage: storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 50000000 // 50MB default
  },
  fileFilter: fileFilter
});

export default upload;
