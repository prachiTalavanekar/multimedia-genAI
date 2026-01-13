import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';
import { productService } from '../services/productService';
import { Plus, Search, Filter } from 'lucide-react';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    category: '',
    search: ''
  });

  useEffect(() => {
    loadProducts();
  }, [filters]);

  const loadProducts = async () => {
    try {
      const data = await productService.getProducts(filters);
      setProducts(data.products || []);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-light mb-2">Products</h1>
            <p className="text-gray-400">Manage your product catalog</p>
          </div>
          <Link to="/products/new" className="btn-primary flex items-center space-x-2">
            <Plus size={20} />
            <span>New Product</span>
          </Link>
        </div>

        {/* Filters */}
        <div className="card mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                name="search"
                value={filters.search}
                onChange={handleFilterChange}
                className="input pl-10"
                placeholder="Search products..."
              />
            </div>

            <select
              name="category"
              value={filters.category}
              onChange={handleFilterChange}
              className="input"
            >
              <option value="">All Categories</option>
              <option value="fashion">Fashion</option>
              <option value="electronics">Electronics</option>
              <option value="home">Home</option>
              <option value="beauty">Beauty</option>
              <option value="sports">Sports</option>
              <option value="toys">Toys</option>
              <option value="food">Food</option>
              <option value="other">Other</option>
            </select>

            <select
              name="status"
              value={filters.status}
              onChange={handleFilterChange}
              className="input"
            >
              <option value="">All Status</option>
              <option value="draft">Draft</option>
              <option value="processing">Processing</option>
              <option value="ready">Ready</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        {products.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Link
                key={product._id}
                to={`/products/${product._id}`}
                className="card hover:scale-105 transition-transform"
              >
                {product.originalImages?.[0] ? (
                  <img
                    src={product.originalImages[0].url}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                ) : (
                  <div className="w-full h-48 bg-white/5 rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-gray-400">No image</span>
                  </div>
                )}

                <h3 className="text-lg font-semibold text-light mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-400 mb-3 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-secondary font-semibold">
                    ${product.price}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    product.status === 'ready' ? 'bg-green-500/20 text-green-400' :
                    product.status === 'processing' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-gray-500/20 text-gray-400'
                  }`}>
                    {product.status}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between text-xs text-gray-400">
                  <span className="capitalize">{product.category}</span>
                  <span>{new Date(product.createdAt).toLocaleDateString()}</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <p className="text-gray-400 mb-4">No products found</p>
            <Link to="/products/new" className="btn-primary inline-flex items-center space-x-2">
              <Plus size={20} />
              <span>Create Your First Product</span>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
};

export default Products;
