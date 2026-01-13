import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  },
  asset: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Asset'
  },
  metricType: {
    type: String,
    required: true,
    enum: ['engagement', 'ctr', 'conversion', 'view', 'download', 'share']
  },
  value: {
    type: Number,
    required: true
  },
  prediction: {
    isPrediction: {
      type: Boolean,
      default: false
    },
    confidence: Number,
    model: String
  },
  platform: {
    type: String,
    enum: ['facebook', 'instagram', 'google-ads', 'amazon', 'shopify', 'website', 'other']
  },
  demographics: {
    ageGroup: String,
    gender: String,
    location: String
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  metadata: mongoose.Schema.Types.Mixed
}, {
  timestamps: true
});

// Index for analytics queries
analyticsSchema.index({ user: 1, timestamp: -1 });
analyticsSchema.index({ product: 1, metricType: 1 });
analyticsSchema.index({ asset: 1 });

const Analytics = mongoose.model('Analytics', analyticsSchema);

export default Analytics;
