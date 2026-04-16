import { useState, useEffect } from 'react';
import axios from 'axios';
import { ShoppingBag, Star, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data);
        setFilteredProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (category === 'all') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category === category));
    }
  }, [category, products]);

  const categories = ['all', 'electronics', 'clothing', 'shoes', 'accessories'];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <h1 className="text-5xl font-black italic tracking-tighter">THE COLLECTION</h1>
        
        <div className="flex items-center space-x-4 overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
          <Filter className="text-gray-500 mr-2" size={20} />
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-6 py-2 rounded-full border text-sm font-bold uppercase tracking-widest transition-all ${
                category === cat 
                ? 'bg-blue-500 border-blue-500 text-white shadow-lg shadow-blue-500/30' 
                : 'border-white border-opacity-10 hover:bg-white hover:bg-opacity-5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {Array(8).fill(0).map((_, i) => (
            <div key={i} className="glass-card h-96 animate-pulse opacity-50" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <div key={product._id} className="glass-card group overflow-hidden flex flex-col">
              <Link to={`/product/${product._id}`} className="block h-72 overflow-hidden relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-black bg-opacity-50 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-xs font-bold">{product.rating || '4.5'}</span>
                </div>
              </Link>

              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{product.category}</span>
                  <Link to={`/product/${product._id}`}>
                    <h3 className="text-xl font-bold mt-1 group-hover:text-blue-400 transition-colors uppercase truncate">
                      {product.name}
                    </h3>
                  </Link>
                </div>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white border-opacity-5">
                  <span className="text-2xl font-black">${product.price}</span>
                  <button 
                    onClick={() => addToCart(product)}
                    className="p-3 bg-blue-500 rounded-xl hover:bg-blue-600 shadow-lg shadow-blue-500/20 active:scale-95 transition-all text-white"
                  >
                    <ShoppingBag size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && filteredProducts.length === 0 && (
        <div className="text-center py-20 bg-white bg-opacity-5 rounded-3xl">
          <p className="text-gray-400 text-xl font-medium">No products found in this category.</p>
        </div>
      )}
    </div>
  );
};

export default Products;
