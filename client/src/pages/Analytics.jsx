import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';
import { analyticsService } from '../services/analyticsService';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Eye, MousePointer, Share2 } from 'lucide-react';

const Analytics = () => {
  const [loading, setLoading] = useState(true);
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const data = await analyticsService.getDashboard();
      setDashboard(data);
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  const statCards = [
    {
      icon: TrendingUp,
      label: 'Avg Engagement',
      value: `${dashboard?.avgEngagement?.toFixed(1) || 0}%`,
      color: 'bg-green-500'
    },
    {
      icon: MousePointer,
      label: 'Avg CTR',
      value: `${dashboard?.avgCTR?.toFixed(2) || 0}%`,
      color: 'bg-blue-500'
    },
    {
      icon: Eye,
      label: 'Total Products',
      value: dashboard?.totalProducts || 0,
      color: 'bg-purple-500'
    },
    {
      icon: Share2,
      label: 'Total Assets',
      value: dashboard?.totalAssets || 0,
      color: 'bg-orange-500'
    }
  ];

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-light mb-2">Analytics Dashboard</h1>
          <p className="text-gray-400">Track your content performance</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="card">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="text-white" size={24} />
                </div>
                <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-light">{stat.value}</p>
              </div>
            );
          })}
        </div>

        {/* Platform Breakdown */}
        {dashboard?.platformBreakdown?.length > 0 && (
          <div className="card mb-8">
            <h2 className="text-xl font-bold text-light mb-6">Platform Performance</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dashboard.platformBreakdown}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="_id" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#090040', border: '1px solid #471396' }}
                />
                <Legend />
                <Bar dataKey="avgValue" fill="#471396" name="Avg Performance" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </main>
    </div>
  );
};

export default Analytics;
