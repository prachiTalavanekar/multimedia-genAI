import mongoose from 'mongoose';

const aiJobSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  },
  jobType: {
    type: String,
    required: true,
    enum: [
      'image-enhancement',
      'background-generation',
      'text-to-image',
      'image-to-video',
      'text-to-video',
      'voiceover-generation',
      '3d-visualization',
      'performance-prediction',
      'creative-branding'
    ]
  },
  status: {
    type: String,
    enum: ['queued', 'processing', 'completed', 'failed'],
    default: 'queued'
  },
  progress: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  inputData: {
    sourceUrl: String,
    prompt: String,
    parameters: mongoose.Schema.Types.Mixed
  },
  outputData: {
    resultUrl: String,
    metadata: mongoose.Schema.Types.Mixed
  },
  error: {
    message: String,
    code: String,
    timestamp: Date
  },
  aiServiceEndpoint: String,
  processingTime: Number, // in milliseconds
  creditsUsed: {
    type: Number,
    default: 1
  },
  startedAt: Date,
  completedAt: Date
}, {
  timestamps: true
});

// Index for job queue management
aiJobSchema.index({ status: 1, createdAt: 1 });
aiJobSchema.index({ user: 1, status: 1 });

const AIJob = mongoose.model('AIJob', aiJobSchema);

export default AIJob;
