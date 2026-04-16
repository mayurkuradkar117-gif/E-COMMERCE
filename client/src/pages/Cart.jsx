import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';

const Cart = () => {
  const { cartItems, removeFromCart, updateQty, cartTotal } = useCart();
  const navigate = useNavigate();

  const checkoutHandler = () => {
    navigate('/login?redirect=/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-40 space-y-6">
        <div className="flex justify-center text-gray-700">
           <ShoppingBag size={100} />
        </div>
        <h2 className="text-4xl font-black italic uppercase tracking-tighter">Your Portal is Empty</h2>
        <p className="text-gray-400 font-medium">No items found in your cargo hold.</p>
        <Link to="/products" className="btn-primary inline-flex items-center gap-2 px-8 py-3">
          Explore Collection <ArrowRight size={20} />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <h1 className="text-5xl font-black italic uppercase tracking-tighter">Cargo Hold</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cartItems.map((item) => (
            <div key={item._id} className="glass-card p-6 flex flex-col sm:flex-row items-center gap-8">
              <div className="w-32 h-32 rounded-xl overflow-hidden flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-grow space-y-2 text-center sm:text-left">
                <h3 className="text-xl font-bold uppercase truncate max-w-xs">{item.name}</h3>
                <p className="text-blue-400 font-black text-2xl">${item.price}</p>
              </div>

              <div className="flex items-center gap-4 bg-white bg-opacity-5 p-2 rounded-xl border border-white border-opacity-10">
                <button 
                  onClick={() => updateQty(item._id, Math.max(1, item.qty - 1))}
                  className="p-1 hover:bg-white hover:bg-opacity-10 rounded-lg transition-all"
                >
                  <Minus size={18} />
                </button>
                <span className="w-8 text-center font-bold text-lg">{item.qty}</span>
                <button 
                  onClick={() => updateQty(item._id, item.qty + 1)}
                  className="p-1 hover:bg-white hover:bg-opacity-10 rounded-lg transition-all"
                >
                  <Plus size={18} />
                </button>
              </div>

              <button 
                onClick={() => removeFromCart(item._id)}
                className="p-3 text-red-400 hover:bg-red-500 hover:bg-opacity-10 rounded-xl transition-all"
              >
                <Trash2 size={22} />
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="space-y-6">
          <div className="glass-card p-8 space-y-6 sticky top-32">
            <h2 className="text-2xl font-black uppercase tracking-widest border-b border-white border-opacity-10 pb-4">
                Transmission Summary
            </h2>
            
            <div className="space-y-4">
              <div className="flex justify-between text-gray-400 font-medium">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-400 font-medium">
                <span>Cargo Tax (0%)</span>
                <span>$0.00</span>
              </div>
              <div className="flex justify-between text-gray-400 font-medium">
                <span>Shipping</span>
                <span className="text-green-400 font-bold">FREE</span>
              </div>
              <div className="flex justify-between text-2xl font-black border-t border-white border-opacity-10 pt-4 mt-4">
                <span>TOTAL</span>
                <span className="text-blue-400">${cartTotal.toFixed(2)}</span>
              </div>
            </div>

            <button 
              onClick={checkoutHandler}
              className="w-full btn-primary py-5 text-xl font-black uppercase tracking-tighter flex items-center justify-center gap-3"
            >
              Initiate Checkout <ArrowRight size={24} />
            </button>
            
            <div className="flex items-center justify-center gap-4 pt-4 grayscale opacity-50">
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-6" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-8" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
