import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShoppingBag, Star, ChevronLeft, Truck, ShieldCheck, RefreshCcw } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );

  if (!product) return (
    <div className="text-center py-20">
      <h2 className="text-3xl font-bold">Product not found.</h2>
      <Link to="/products" className="text-blue-400 mt-4 block">Back to collection</Link>
    </div>
  );

  return (
    <div className="space-y-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors uppercase text-sm font-bold tracking-widest"
      >
        <ChevronLeft size={20} /> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Product Image */}
        <div className="glass-card overflow-hidden h-[500px] lg:h-[700px]">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <span className="text-blue-400 font-bold uppercase tracking-[0.2em]">{product.category}</span>
            <h1 className="text-5xl md:text-7xl font-black italic tracking-tigh uppercase leading-none">
                {product.name}
            </h1>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1 bg-white bg-opacity-10 px-3 py-1 rounded-full">
                <Star size={18} className="text-yellow-400 fill-yellow-400" />
                <span className="font-bold">{product.rating || '4.5'}</span>
                <span className="text-gray-500 text-sm ml-1">({product.numReviews || '120'} reviews)</span>
              </div>
              <span className={`text-sm font-bold ${product.stock > 0 ? 'text-green-400' : 'text-red-400'}`}>
                {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
              </span>
            </div>
          </div>

          <p className="text-xl text-gray-300 leading-relaxed font-medium">
            {product.description}
          </p>

          <div className="flex items-end gap-4">
            <span className="text-6xl font-black text-white">${product.price}</span>
            <span className="text-gray-500 line-through text-2xl mb-2">${(product.price * 1.2).toFixed(2)}</span>
          </div>

          <div className="pt-8 border-t border-white border-opacity-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex flex-col items-center text-center space-y-2 p-4 glass-card">
                  <Truck size={24} className="text-blue-400" />
                  <span className="text-xs font-bold uppercase tracking-widest">Free Cargo</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2 p-4 glass-card">
                  <ShieldCheck size={24} className="text-blue-400" />
                  <span className="text-xs font-bold uppercase tracking-widest">Trust Gear</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2 p-4 glass-card">
                  <RefreshCcw size={24} className="text-blue-400" />
                  <span className="text-xs font-bold uppercase tracking-widest">Elite Return</span>
              </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button 
              disabled={product.stock === 0}
              onClick={() => {
                  addToCart(product);
                  navigate('/cart');
              }}
              className="flex-grow btn-primary flex items-center justify-center gap-2 py-5 text-xl uppercase tracking-tighter disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add to Portal <ShoppingBag size={24} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
