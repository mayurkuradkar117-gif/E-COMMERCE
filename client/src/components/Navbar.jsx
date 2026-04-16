import { Link } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();

  return (
    <nav className="glass-nav px-6 py-4 flex items-center justify-between">
      <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
        GALAXY SHOP
      </Link>

      <div className="hidden md:flex items-center space-x-8">
        <Link to="/products" className="hover:text-blue-400 transition-colors">Products</Link>
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search products..." 
            className="bg-slate-900 border border-slate-700 text-white placeholder-gray-400 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-64 transition-all"
          />
          <Search className="absolute right-3 top-1.5 text-gray-400" size={18} />
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <Link to="/cart" className="relative p-2 hover:bg-white hover:bg-opacity-10 rounded-full transition-all">
          <ShoppingCart size={22} />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center border-2 border-dark">
              {cartCount}
            </span>
          )}
        </Link>

        {user ? (
          <div className="flex items-center space-x-4">
            <Link to="/profile" className="flex items-center gap-2 hover:text-blue-400 transition-colors bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
              <User size={18} />
              <span className="text-sm font-bold tracking-wider">{user.name}</span>
            </Link>
            <button 
              onClick={logout}
              className="p-2 hover:bg-red-500/20 rounded-full text-red-400 transition-all"
            >
              <LogOut size={22} />
            </button>
          </div>
        ) : (
          <Link to="/login" className="flex items-center space-x-2 btn-primary">
            <User size={18} />
            <span>Login</span>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
