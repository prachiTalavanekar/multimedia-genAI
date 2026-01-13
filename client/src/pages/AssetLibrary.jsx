import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';
import { assetService } from '../services/assetService';
import { Download, Trash2, Image as ImageIcon, Video, Box } from 'lucide-react';
import toast from 'react-hot-toast';

const AssetLibrary = () => {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    loadAssets();
  }, [filter]);

  const loadAssets = async () => {
    try {
      const data = await assetService.getAssets({ type: filter });
      setAssets(data.assets || []);
    } catch (error) {
      console.error('Error loading assets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (assetId) => {
    try {
      const data = await assetService.downloadAsset(assetId);
      window.open(data.downloadUrl, '_blank');
      toast.success('Download started');
    } catch (error) {
      toast.error('Failed to download asset');
    }
  };

  const handleDelete = async (assetId) => {
    if (!confirm('Are you sure you want to delete this asset?')) return;

    try {
      await assetService.deleteAsset(assetId);
      toast.success('Asset deleted');
      loadAssets();
    } catch (error) {
      toast.error('Failed to delete asset');
    }
  };

  const getAssetIcon = (type) => {
    switch (type) {
      case 'image':
        return ImageIcon;
      case 'video':
        return Video;
      case '3d-model':
        return Box;
      default:
        return ImageIcon;
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-light mb-2">Asset Library</h1>
          <p className="text-gray-400">Manage all your generated assets</p>
        </div>

        {/* Filters */}
        <div className="card mb-8">
          <div className="flex space-x-4">
            <button
              onClick={() => setFilter('')}
              className={`px-4 py-2 rounded-lg transition-all ${
                filter === '' ? 'bg-gradient-primary text-white' : 'bg-white/5 text-gray-400'
              }`}
            >
              All Assets
            </button>
            <button
              onClick={() => setFilter('image')}
              className={`px-4 py-2 rounded-lg transition-all ${
                filter === 'image' ? 'bg-gradient-primary text-white' : 'bg-white/5 text-gray-400'
              }`}
            >
              Images
            </button>
            <button
              onClick={() => setFilter('video')}
              className={`px-4 py-2 rounded-lg transition-all ${
                filter === 'video' ? 'bg-gradient-primary text-white' : 'bg-white/5 text-gray-400'
              }`}
            >
              Videos
            </button>
            <button
              onClick={() => setFilter('3d-model')}
              className={`px-4 py-2 rounded-lg transition-all ${
                filter === '3d-model' ? 'bg-gradient-primary text-white' : 'bg-white/5 text-gray-400'
              }`}
            >
              3D Models
            </button>
          </div>
        </div>

        {/* Assets Grid */}
        {assets.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {assets.map((asset) => {
              const Icon = getAssetIcon(asset.type);
              return (
                <div key={asset._id} className="card group">
                  {/* Preview */}
                  <div className="relative mb-4">
                    {asset.type === 'image' ? (
                      <img
                        src={asset.url}
                        alt={asset.name}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    ) : (
                      <div className="w-full h-48 bg-white/5 rounded-lg flex items-center justify-center">
                        <Icon className="text-secondary" size={48} />
                      </div>
                    )}
                    
                    {/* Overlay Actions */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center space-x-2">
                      <button
                        onClick={() => handleDownload(asset._id)}
                        className="p-2 bg-secondary rounded-full hover:bg-secondary/80"
                      >
                        <Download size={20} className="text-white" />
                      </button>
                      <button
                        onClick={() => handleDelete(asset._id)}
                        className="p-2 bg-red-500 rounded-full hover:bg-red-600"
                      >
                        <Trash2 size={20} className="text-white" />
                      </button>
                    </div>
                  </div>

                  {/* Info */}
                  <h3 className="text-light font-medium mb-1 truncate">{asset.name}</h3>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span className="capitalize">{asset.type}</span>
                    <span>{(asset.size / 1024 / 1024).toFixed(2)} MB</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">
                    {new Date(asset.createdAt).toLocaleDateString()}
                  </p>
                  {asset.metadata?.aiGenerated && (
                    <span className="inline-block mt-2 px-2 py-1 bg-secondary/20 text-secondary rounded text-xs">
                      AI Generated
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="card text-center py-12">
            <p className="text-gray-400">No assets found</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default AssetLibrary;
