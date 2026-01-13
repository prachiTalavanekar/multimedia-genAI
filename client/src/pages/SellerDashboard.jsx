import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { productService } from '../services/productService';
import { analyticsService } from '../services/analyticsService';
import { aiService } from '../services/aiService';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';
import { 
  Package, 
  Image, 
  TrendingUp, 
  Zap,
  Plus,
  ArrowRight 
} from 'lucide-react';

const SellerDashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalAssets: 0,
    avgEngagement: 0,
    avgCTR: 0
  });
  const [recentProducts, setRecentProducts] = useState([]);
  const [recentJobs, setRecentJobs] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [dashboardData, productsData, jobsData] = await Promise.all([
        analyticsService.getDashboard(),
        productService.getProducts({ limit: 5 }),
        aiService.getUserJobs({ limit: 5 })
      ]);

      setStats(dashboardData);
      setRecentProducts(productsData.products || []);
      setRecentJobs(jobsData.jobs || []);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  const statCards = [
    {
      icon: Package,
      label: 'Total Products',
      value: stats.totalProducts,
      color: 'bg-blue-500'
    },
    {
      icon: Image,
      label: 'Total Assets',
      value: stats.totalAssets,
      color: 'bg-purple-500'
    },
    {
      icon: TrendingUp,
      label: 'Avg Engagement',
      value: `${stats.avgEngagement.toFixed(1)}%`,
      color: 'bg-green-500'
    },
    {
      icon: Zap,
      label: 'Avg CTR',
      value: `${stats.avgCTR.toFixed(2)}%`,
      color: 'bg-orange-500'
    }
  ];

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-light mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-400">Here's what's happening with your content today</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="card">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                    <Icon className="text-white" size={24} />
                  </div>
                </div>
                <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-light">{stat.value}</p>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Link to="/products/new" className="card hover:scale-105 transition-transform">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Plus className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-light">New Product</h3>
                <p className="text-sm text-gray-400">Upload and create</p>
              </div>
            </div>
          </Link>

          <Link to="/ai-studio" className="card hover:scale-105 transition-transform">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Zap className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-light">AI Studio</h3>
                <p className="text-sm text-gray-400">Generate content</p>
              </div>
            </div>
          </Link>

          <Link to="/analytics" className="card hover:scale-105 transition-transform">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                <TrendingUp className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-light">Analytics</h3>
                <p className="text-sm text-gray-400">View insights</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Recent Products */}
        <div className="card mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-light">Recent Products</h2>
            <Link to="/products" className="text-secondary hover:underline flex items-center">
              View All <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          {recentProducts.length > 0 ? (
            <div className="space-y-4">
              {recentProducts.map((product) => (
                <Link
                  key={product._id}
                  to={`/products/${product._id}`}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <div>
                    <h3 className="text-light font-medium">{product.name}</h3>
                    <p className="text-sm text-gray-400">{product.category}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    product.status === 'ready' ? 'bg-green-500/20 text-green-400' :
                    product.status === 'processing' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-gray-500/20 text-gray-400'
                  }`}>
                    {product.status}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-center py-8">No products yet. Create your first product!</p>
          )}
        </div>

        {/* Recent AI Jobs */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-light">Recent AI Jobs</h2>
            <Link to="/ai-studio" className="text-secondary hover:underline flex items-center">
              View All <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          {recentJobs.length > 0 ? (
            <div className="space-y-4">
              {recentJobs.map((job) => (
                <div
                  key={job._id}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-lg"
                >
                  <div>
                    <h3 className="text-light font-medium capitalize">
                      {job.jobType.replace(/-/g, ' ')}
                    </h3>
                    <p className="text-sm text-gray-400">
                      {new Date(job.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    job.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                    job.status === 'processing' ? 'bg-yellow-500/20 text-yellow-400' :
                    job.status === 'failed' ? 'bg-red-500/20 text-red-400' :
                    'bg-gray-500/20 text-gray-400'
                  }`}>
                    {job.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-center py-8">No AI jobs yet. Start creating!</p>
          )}
        </div>
      </main>
    </div>
  );
};

export default SellerDashboard;
