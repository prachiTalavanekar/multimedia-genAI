import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';
import { useAuth } from '../contexts/AuthContext';
import { Users, Package, Image, TrendingUp } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const statCards = [
    { icon: Users, label: 'Total Users', value: '1,234', color: 'bg-blue-500' },
    { icon: Package, label: 'Total Products', value: '5,678', color: 'bg-purple-500' },
    { icon: Image, label: 'Total Assets', value: '12,345', color: 'bg-green-500' },
    { icon: TrendingUp, label: 'Active Jobs', value: '89', color: 'bg-orange-500' }
  ];

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-light mb-2">Admin Dashboard</h1>
          <p className="text-gray-400">System overview and management</p>
        </div>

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

        <div className="card">
          <h2 className="text-xl font-bold text-light mb-4">System Status</h2>
          <p className="text-gray-400">All systems operational</p>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
