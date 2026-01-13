import Analytics from '../models/Analytics.js';
import Product from '../models/Product.js';
import Asset from '../models/Asset.js';

// @desc    Get analytics dashboard data
// @route   GET /api/analytics/dashboard
// @access  Private
export const getDashboard = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // Get total products
    const totalProducts = await Product.countDocuments({ user: userId });

    // Get total assets
    const totalAssets = await Asset.countDocuments({ user: userId });

    // Get analytics by type
    const engagementData = await Analytics.aggregate([
      { $match: { user: userId, metricType: 'engagement' } },
      {
        $group: {
          _id: null,
          avgEngagement: { $avg: '$value' },
          totalRecords: { $sum: 1 }
        }
      }
    ]);

    const ctrData = await Analytics.aggregate([
      { $match: { user: userId, metricType: 'ctr' } },
      {
        $group: {
          _id: null,
          avgCTR: { $avg: '$value' },
          totalRecords: { $sum: 1 }
        }
      }
    ]);

    // Get recent analytics
    const recentAnalytics = await Analytics.find({ user: userId })
      .sort({ timestamp: -1 })
      .limit(10)
      .populate('product', 'name')
      .populate('asset', 'name type');

    // Get platform breakdown
    const platformBreakdown = await Analytics.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: '$platform',
          count: { $sum: 1 },
          avgValue: { $avg: '$value' }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      dashboard: {
        totalProducts,
        totalAssets,
        avgEngagement: engagementData[0]?.avgEngagement || 0,
        avgCTR: ctrData[0]?.avgCTR || 0,
        recentAnalytics,
        platformBreakdown
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get analytics for specific product
// @route   GET /api/analytics/product/:productId
// @access  Private
export const getProductAnalytics = async (req, res, next) => {
  try {
    const { productId } = req.params;

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Check ownership
    if (product.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    const analytics = await Analytics.find({ product: productId })
      .sort({ timestamp: -1 });

    // Aggregate by metric type
    const metricSummary = await Analytics.aggregate([
      { $match: { product: productId } },
      {
        $group: {
          _id: '$metricType',
          avgValue: { $avg: '$value' },
          maxValue: { $max: '$value' },
          minValue: { $min: '$value' },
          count: { $sum: 1 }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      analytics,
      summary: metricSummary
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create analytics record
// @route   POST /api/analytics
// @access  Private
export const createAnalytics = async (req, res, next) => {
  try {
    const { product, asset, metricType, value, platform, demographics } = req.body;

    const analytics = await Analytics.create({
      user: req.user.id,
      product,
      asset,
      metricType,
      value,
      platform,
      demographics
    });

    res.status(201).json({
      success: true,
      message: 'Analytics record created',
      analytics
    });
  } catch (error) {
    next(error);
  }
};
