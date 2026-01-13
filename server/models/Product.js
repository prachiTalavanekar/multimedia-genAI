import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Please provide a product name'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide a product description']
  },
  category: {
    type: String,
    required: true,
    enum: ['fashion', 'electronics', 'home', 'beauty', 'sports', 'toys', 'food', 'other']
  },
  price: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'USD'
  },
  originalImages: [{
    url: String,
    filename: String,
    size: Number,
    uploadedAt: Date
  }],
  processedAssets: [{
    type: {
      type: String,
      enum: ['enhanced-image', 'background-gen', 'text-to-image', 'video', 'animated-video', '3d-model', 'advertisement']
    },
    url: String,
    filename: String,
    metadata: mongoose.Schema.Types.Mixed,
    createdAt: Date
  }],
  aiMetadata: {
    segmentationData: mongoose.Schema.Types.Mixed,
    enhancementApplied: Boolean,
    backgroundStyle: String,
    generatedVariants: Number
  },
  analytics: {
    predictedCTR: Number,
    predictedEngagement: Number,
    recommendedImprovements: [String],
    performanceScore: Number
  },
  tags: [String],
  status: {
    type: String,
    enum: ['draft', 'processing', 'ready', 'published', 'archived'],
    default: 'draft'
  },
  marketplace: {
    isPublished: {
      type: Boolean,
      default: false
    },
    platforms: [String],
    publishedAt: Date
  }
}, {
  timestamps: true
});

// Index for faster queries
productSchema.index({ user: 1, status: 1 });
productSchema.index({ category: 1 });
productSchema.index({ createdAt: -1 });

const Product = mongoose.model('Product', productSchema);

export default Product;
