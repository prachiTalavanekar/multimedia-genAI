import mongoose from 'mongoose';

const assetSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  },
  aiJob: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'AIJob'
  },
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: true,
    enum: ['image', 'video', '3d-model', 'audio', 'document']
  },
  format: {
    type: String,
    required: true
  },
  url: {
    type: String,
    required: true
  },
  thumbnailUrl: String,
  size: {
    type: Number,
    required: true
  },
  dimensions: {
    width: Number,
    height: Number,
    duration: Number // for videos
  },
  metadata: {
    originalFilename: String,
    mimeType: String,
    aiGenerated: {
      type: Boolean,
      default: false
    },
    aiModel: String,
    processingParams: mongoose.Schema.Types.Mixed
  },
  tags: [String],
  category: String,
  version: {
    type: Number,
    default: 1
  },
  parentAsset: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Asset'
  },
  versions: [{
    versionNumber: Number,
    url: String,
    createdAt: Date,
    changes: String
  }],
  downloads: {
    type: Number,
    default: 0
  },
  isPublic: {
    type: Boolean,
    default: false
  },
  expiresAt: Date
}, {
  timestamps: true
});

// Index for asset library queries
assetSchema.index({ user: 1, type: 1 });
assetSchema.index({ product: 1 });
assetSchema.index({ createdAt: -1 });

const Asset = mongoose.model('Asset', assetSchema);

export default Asset;
