import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';
import { productService } from '../services/productService';
import toast from 'react-hot-toast';
import { Edit, Trash2, Wand2, Download } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      const data = await productService.getProduct(id);
      setProduct(data);
    } catch (error) {
      toast.error('Failed to load product');
      navigate('/products');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      await productService.deleteProduct(id);
      toast.success('Product deleted successfully');
      navigate('/products');
    } catch (error) {
      toast.error('Failed to delete product');
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!product) {
    return null;
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-light mb-2">{product.name}</h1>
            <p className="text-gray-400">Product Details</p>
          </div>
          <div className="flex space-x-3">
            <Link to={`/ai-studio?productId=${product._id}`} className="btn-secondary flex items-center space-x-2">
              <Wand2 size={20} />
              <span>AI Studio</span>
            </Link>
            <button className="btn-outline flex items-center space-x-2">
              <Edit size={20} />
              <span>Edit</span>
            </button>
            <button onClick={handleDelete} className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors flex items-center space-x-2">
              <Trash2 size={20} />
              <span>Delete</span>
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Original Images */}
            <div className="card">
              <h2 className="text-xl font-bold text-light mb-4">Original Images</h2>
              {product.originalImages?.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {product.originalImages.map((image, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={image.url}
                        alt={`Product ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                        <a
                          href={image.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white"
                        >
                          <Download size={24} />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400">No images uploaded</p>
              )}
            </div>

            {/* AI Generated Assets */}
            <div className="card">
              <h2 className="text-xl font-bold text-light mb-4">AI Generated Assets</h2>
              {product.processedAssets?.length > 0 ? (
                <div className="space-y-4">
                  {product.processedAssets.map((asset, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <img
                          src={asset.url}
                          alt={asset.type}
                          className="w-16 h-16 object-cover rounded"
                        />
                        <div>
                          <h3 className="text-light font-medium capitalize">
                            {asset.type.replace(/-/g, ' ')}
                          </h3>
                          <p className="text-sm text-gray-400">
                            {new Date(asset.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <a
                        href={asset.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                      >
                        View
                      </a>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-400 mb-4">No AI assets generated yet</p>
                  <Link to={`/ai-studio?productId=${product._id}`} className="btn-primary inline-flex items-center space-x-2">
                    <Wand2 size={20} />
                    <span>Generate with AI</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="card">
              <h2 className="text-xl font-bold text-light mb-4">Description</h2>
              <p className="text-gray-300">{product.description}</p>
            </div>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
            {/* Product Info */}
            <div className="card">
              <h3 className="text-lg font-bold text-light mb-4">Product Info</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-400">Price</p>
                  <p className="text-xl font-bold text-secondary">
                    {product.currency} {product.price}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Category</p>
                  <p className="text-light capitalize">{product.category}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Status</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs ${
                    product.status === 'ready' ? 'bg-green-500/20 text-green-400' :
                    product.status === 'processing' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-gray-500/20 text-gray-400'
                  }`}>
                    {product.status}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Created</p>
                  <p className="text-light">
                    {new Date(product.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div className="card">
                <h3 className="text-lg font-bold text-light mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-secondary/20 text-secondary rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Analytics */}
            {product.analytics && (
              <div className="card">
                <h3 className="text-lg font-bold text-light mb-4">Analytics</h3>
                <div className="space-y-3">
                  {product.analytics.predictedCTR && (
                    <div>
                      <p className="text-sm text-gray-400">Predicted CTR</p>
                      <p className="text-lg font-semibold text-light">
                        {product.analytics.predictedCTR.toFixed(2)}%
                      </p>
                    </div>
                  )}
                  {product.analytics.predictedEngagement && (
                    <div>
                      <p className="text-sm text-gray-400">Predicted Engagement</p>
                      <p className="text-lg font-semibold text-light">
                        {product.analytics.predictedEngagement.toFixed(1)}%
                      </p>
                    </div>
                  )}
                  {product.analytics.performanceScore && (
                    <div>
                      <p className="text-sm text-gray-400">Performance Score</p>
                      <p className="text-lg font-semibold text-light">
                        {product.analytics.performanceScore}/100
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;
