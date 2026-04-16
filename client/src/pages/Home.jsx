import { useState, useEffect } from 'react';
import axios from 'axios';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setFeaturedProducts(data.slice(0, 4));
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden rounded-3xl">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/30 to-purple-600/30 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1600&q=80" 
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover transform scale-105 hover:scale-100 transition-transform duration-1000"
        />
        <div className="relative z-20 text-center space-y-6 px-4">
          <h1 className="text-6xl md:text-8xl font-black tracking-tight fade-in">
            TECH <span className="text-blue-400">&</span> TRENDS
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto font-medium">
            Explore the next generation of gadgets and fashion. High-quality products curated for the modern galaxy explorer.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/products" className="btn-primary flex items-center gap-2 text-lg px-8 py-3">
              Shop Now <ShoppingBag size={20} />
            </Link>
            <Link to="/register" className="btn-secondary text-lg px-8 py-3">
              Join Club
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="space-y-8">
        <div className="flex items-end justify-between">
          <div className="space-y-2">
            <h2 className="text-4xl font-bold">Featured Arrivals</h2>
            <p className="text-gray-400">Handpicked items for your futuristic lifestyle.</p>
          </div>
          <Link to="/products" className="text-blue-400 flex items-center gap-2 hover:underline">
            View All <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.length > 0 ? (
            featuredProducts.map(product => (
              <div key={product._id} className="glass-card overflow-hidden group">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">{product.category}</span>
                    <h3 className="text-xl font-bold mt-1 truncate">{product.name}</h3>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-white">${product.price}</span>
                    <Link to={`/product/${product._id}`} className="p-3 bg-white bg-opacity-10 rounded-full hover:bg-blue-500 transition-all">
                      <ArrowRight size={20} />
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
             Array(4).fill(0).map((_, i) => (
                <div key={i} className="glass-card h-96 animate-pulse opacity-50" />
             ))
          )}
        </div>
      </section>

      {/* Categories Banner */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {['Electronics', 'Clothing', 'Shoes'].map(cat => (
              <div key={cat} className="h-48 glass-card flex items-center justify-center cursor-pointer hover:bg-white hover:bg-opacity-10 transition-all">
                  <h3 className="text-2xl font-black uppercase tracking-tighter">{cat}</h3>
              </div>
          ))}
      </section>
    </div>
  );
};

export default Home;
