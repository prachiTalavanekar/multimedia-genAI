import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, User, Settings } from 'lucide-react';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="glass sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">G</span>
            </div>
            <span className="text-xl font-bold gradient-text">GenCreative AI</span>
          </Link>

          {/* Navigation Links */}
          {isAuthenticated && (
            <div className="hidden md:flex items-center space-x-6">
              <Link 
                to={user?.role === 'admin' ? '/admin/dashboard' : '/seller/dashboard'} 
                className="text-light hover:text-secondary transition-colors"
              >
                Dashboard
              </Link>
              <Link 
                to="/products" 
                className="text-light hover:text-secondary transition-colors"
              >
                Products
              </Link>
              <Link 
                to="/ai-studio" 
                className="text-light hover:text-secondary transition-colors"
              >
                AI Studio
              </Link>
              <Link 
                to="/assets" 
                className="text-light hover:text-secondary transition-colors"
              >
                Assets
              </Link>
              <Link 
                to="/analytics" 
                className="text-light hover:text-secondary transition-colors"
              >
                Analytics
              </Link>
            </div>
          )}

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <div className="flex items-center space-x-2 text-light">
                  <User size={20} />
                  <span className="hidden md:block">{user?.name}</span>
                  <span className="px-2 py-1 bg-secondary/30 rounded text-xs">
                    {user?.subscription?.creditsRemaining || 0} credits
                  </span>
                </div>
                <Link 
                  to="/settings" 
                  className="text-light hover:text-secondary transition-colors"
                >
                  <Settings size={20} />
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 text-light hover:text-red-400 transition-colors"
                >
                  <LogOut size={20} />
                  <span className="hidden md:block">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-light hover:text-secondary transition-colors">
                  Login
                </Link>
                <Link to="/register" className="btn-primary">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
