import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Sidebar from '../components/Sidebar';
import toast from 'react-hot-toast';
import { User, Palette, Lock } from 'lucide-react';

const Settings = () => {
  const { user, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    brandName: user?.brandSettings?.brandName || '',
    brandDescription: user?.brandSettings?.brandDescription || '',
    primaryColor: user?.brandSettings?.primaryColor || '#090040',
    secondaryColor: user?.brandSettings?.secondaryColor || '#471396'
  });
  const [loading, setLoading] = useState(false);

  const handleProfileChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await updateProfile({
        name: profileData.name,
        brandSettings: {
          brandName: profileData.brandName,
          brandDescription: profileData.brandDescription,
          primaryColor: profileData.primaryColor,
          secondaryColor: profileData.secondaryColor
        }
      });
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-light mb-2">Settings</h1>
            <p className="text-gray-400">Manage your account and preferences</p>
          </div>

          {/* Tabs */}
          <div className="flex space-x-4 mb-8">
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                activeTab === 'profile' ? 'bg-gradient-primary text-white' : 'bg-white/5 text-gray-400'
              }`}
            >
              <User size={18} />
              <span>Profile</span>
            </button>
            <button
              onClick={() => setActiveTab('brand')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                activeTab === 'brand' ? 'bg-gradient-primary text-white' : 'bg-white/5 text-gray-400'
              }`}
            >
              <Palette size={18} />
              <span>Brand Settings</span>
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                activeTab === 'security' ? 'bg-gradient-primary text-white' : 'bg-white/5 text-gray-400'
              }`}
            >
              <Lock size={18} />
              <span>Security</span>
            </button>
          </div>

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="card">
              <h2 className="text-xl font-bold text-light mb-6">Profile Information</h2>
              <form onSubmit={handleProfileSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-light mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={profileData.name}
                    onChange={handleProfileChange}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-light mb-2">Email</label>
                  <input
                    type="email"
                    value={user?.email}
                    className="input"
                    disabled
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-light mb-2">Role</label>
                  <input
                    type="text"
                    value={user?.role}
                    className="input capitalize"
                    disabled
                  />
                </div>
                <button type="submit" disabled={loading} className="btn-primary">
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            </div>
          )}

          {/* Brand Settings Tab */}
          {activeTab === 'brand' && (
            <div className="card">
              <h2 className="text-xl font-bold text-light mb-6">Brand Settings</h2>
              <form onSubmit={handleProfileSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-light mb-2">Brand Name</label>
                  <input
                    type="text"
                    name="brandName"
                    value={profileData.brandName}
                    onChange={handleProfileChange}
                    className="input"
                    placeholder="Your Brand Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-light mb-2">Brand Description</label>
                  <textarea
                    name="brandDescription"
                    value={profileData.brandDescription}
                    onChange={handleProfileChange}
                    className="input"
                    rows="3"
                    placeholder="Describe your brand..."
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-light mb-2">Primary Color</label>
                    <input
                      type="color"
                      name="primaryColor"
                      value={profileData.primaryColor}
                      onChange={handleProfileChange}
                      className="w-full h-12 rounded-lg cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-light mb-2">Secondary Color</label>
                    <input
                      type="color"
                      name="secondaryColor"
                      value={profileData.secondaryColor}
                      onChange={handleProfileChange}
                      className="w-full h-12 rounded-lg cursor-pointer"
                    />
                  </div>
                </div>
                <button type="submit" disabled={loading} className="btn-primary">
                  {loading ? 'Saving...' : 'Save Brand Settings'}
                </button>
              </form>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="card">
              <h2 className="text-xl font-bold text-light mb-6">Security Settings</h2>
              <p className="text-gray-400">Password change functionality coming soon...</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Settings;
