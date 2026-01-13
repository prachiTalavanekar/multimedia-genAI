import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Wand2, 
  Image, 
  BarChart3, 
  FolderOpen,
  Settings,
  Users
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Sidebar = () => {
  const location = useLocation();
  const { user, isAdmin } = useAuth();

  const menuItems = [
    {
      name: 'Dashboard',
      icon: LayoutDashboard,
      path: isAdmin ? '/admin/dashboard' : '/seller/dashboard',
      roles: ['admin', 'seller']
    },
    {
      name: 'Products',
      icon: Package,
      path: '/products',
      roles: ['admin', 'seller']
    },
    {
      name: 'AI Studio',
      icon: Wand2,
      path: '/ai-studio',
      roles: ['admin', 'seller']
    },
    {
      name: 'Asset Library',
      icon: FolderOpen,
      path: '/assets',
      roles: ['admin', 'seller']
    },
    {
      name: 'Analytics',
      icon: BarChart3,
      path: '/analytics',
      roles: ['admin', 'seller']
    },
    {
      name: 'Users',
      icon: Users,
      path: '/admin/users',
      roles: ['admin']
    },
    {
      name: 'Settings',
      icon: Settings,
      path: '/settings',
      roles: ['admin', 'seller']
    }
  ];

  const filteredMenuItems = menuItems.filter(item => 
    item.roles.includes(user?.role)
  );

  return (
    <aside className="w-64 glass min-h-screen p-6">
      <div className="space-y-2">
        {filteredMenuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-gradient-primary text-white shadow-lg'
                  : 'text-light hover:bg-white/10'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </div>

      {/* Credits Display */}
      <div className="mt-8 p-4 bg-secondary/20 rounded-lg">
        <div className="text-sm text-gray-300 mb-1">Available Credits</div>
        <div className="text-2xl font-bold text-white">
          {user?.subscription?.creditsRemaining || 0}
        </div>
        <div className="text-xs text-gray-400 mt-1">
          {user?.subscription?.plan || 'Free'} Plan
        </div>
        <button className="mt-3 w-full btn-secondary text-sm py-2">
          Upgrade Plan
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
