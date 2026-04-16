import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Truck, ReceiptText, CheckCircle2, AlertCircle } from 'lucide-react';

// Initialize Stripe with placeholder key
const stripePromise = loadStripe('pk_test_placeholder');

const CODCheckout = ({ cartItems, cartTotal, shippingAddress }) => {
  const { user } = useAuth();
  const { clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const orderData = {
        orderItems: cartItems.map(item => ({
            name: item.name,
            quantity: item.qty,
            image: item.image,
            price: item.price,
            product: item._id
        })),
        shippingAddress,
        paymentMethod: 'Cash on Delivery',
        itemsPrice: cartTotal,
        taxPrice: 0,
        shippingPrice: 0,
        totalPrice: cartTotal,
      };

      await axios.post(
        'http://localhost:5000/api/orders',
        orderData,
        { headers: { Authorization: `Bearer ${user.token}` } }
      );

      setSuccess(true);
      clearCart();
      setTimeout(() => navigate('/'), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Order creation failed');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-20 space-y-6 fade-in">
        <div className="flex justify-center text-green-400">
          <CheckCircle2 size={80} />
        </div>
        <h2 className="text-4xl font-black uppercase tracking-tighter">Transmission Secured</h2>
        <p className="text-gray-400 font-medium">Your COD order has been logged in the galactic registry. Redirecting to home...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="p-6 bg-white/5 rounded-2xl border border-white/10 text-gray-300">
        You have selected Cash on Delivery. You will pay the standard amount when the package drops at your destination.
      </div>
      {error && (
        <div className="p-4 bg-red-500/10 text-red-400 rounded-xl flex items-center gap-2 text-sm">
          <AlertCircle size={18} /> {error}
        </div>
      )}
      <button
        type="submit"
        disabled={loading}
        className="w-full btn-primary py-5 text-xl font-black uppercase tracking-widest flex items-center justify-center gap-3 disabled:opacity-50"
      >
        {loading ? 'Processing...' : 'Confirm COD Order'}
      </button>
    </form>
  );
};

const CheckoutForm = ({ cartItems, cartTotal, shippingAddress }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { user } = useAuth();
  const { clearCart } = useCart();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError('');

    try {
      // 1. Create payment intent on server
      const { data: { clientSecret } } = await axios.post(
        'http://localhost:5000/api/payment/create-payment-intent',
        { amount: cartTotal },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );

      // 2. Confirm payment on client
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: { name: user.name, email: user.email },
        },
      });

      if (result.error) {
        setError(result.error.message);
      } else {
        if (result.paymentIntent.status === 'succeeded') {
          // 3. Create order in database
          const orderData = {
            orderItems: cartItems.map(item => ({
                name: item.name,
                quantity: item.qty,
                image: item.image,
                price: item.price,
                product: item._id
            })),
            shippingAddress,
            paymentMethod: 'Stripe',
            itemsPrice: cartTotal,
            taxPrice: 0,
            shippingPrice: 0,
            totalPrice: cartTotal,
          };

          await axios.post(
            'http://localhost:5000/api/orders',
            orderData,
            { headers: { Authorization: `Bearer ${user.token}` } }
          );

          setSuccess(true);
          clearCart();
          setTimeout(() => navigate('/'), 3000);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Payment processing failed');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-20 space-y-6 fade-in">
        <div className="flex justify-center text-green-400">
          <CheckCircle2 size={80} />
        </div>
        <h2 className="text-4xl font-black uppercase tracking-tighter">Transmission Secured</h2>
        <p className="text-gray-400 font-medium">Your card order has been logged in the galactic registry. Redirecting to home...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="space-y-4">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <CreditCard size={20} className="text-blue-400" /> Payment Details
        </h3>
        <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
          <CardElement options={{
            style: {
              base: {
                fontSize: '18px',
                color: '#fff',
                '::placeholder': { color: '#6b7280' },
              },
              invalid: { color: '#f87171' },
            },
          }} />
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-500/10 text-red-400 rounded-xl flex items-center gap-2 text-sm">
          <AlertCircle size={18} /> {error}
        </div>
      )}

      <button
        type="submit"
        disabled={!stripe || loading}
        className="w-full btn-primary py-5 text-xl font-black uppercase tracking-widest flex items-center justify-center gap-3 disabled:opacity-50"
      >
        {loading ? 'Processing...' : 'Authorize Transaction'}
      </button>
    </form>
  );
};

const Checkout = () => {
  const { cartItems, cartTotal } = useCart();
  const [shippingAddress, setShippingAddress] = useState({
    address: '', city: '', postalCode: '', country: ''
  });
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');

  if (cartItems.length === 0) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <h1 className="text-5xl font-black italic uppercase tracking-tighter">Secure Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left Side: Forms */}
        <div className="space-y-12">
          {step === 1 ? (
            <div className="space-y-8 fade-in">
              <h3 className="text-2xl font-bold flex items-center gap-2 uppercase tracking-tighter">
                <Truck size={24} className="text-blue-400" /> Target Destination
              </h3>
              <div className="space-y-6">
                <input 
                  type="text" placeholder="Cargo Destination (Address)" 
                  className="w-full bg-slate-900 border border-slate-700 text-white placeholder-gray-400 rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500 outline-none"
                  value={shippingAddress.address}
                  onChange={(e) => setShippingAddress({...shippingAddress, address: e.target.value})}
                />
                <div className="grid grid-cols-2 gap-4">
                    <input 
                        type="text" placeholder="City Sector" 
                        className="w-full bg-slate-900 border border-slate-700 text-white placeholder-gray-400 rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500 outline-none"
                        value={shippingAddress.city}
                        onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})}
                    />
                    <input 
                        type="text" placeholder="Registry Code" 
                        className="w-full bg-slate-900 border border-slate-700 text-white placeholder-gray-400 rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500 outline-none"
                        value={shippingAddress.postalCode}
                        onChange={(e) => setShippingAddress({...shippingAddress, postalCode: e.target.value})}
                    />
                </div>
                <input 
                  type="text" placeholder="Galaxy System (Country)" 
                  className="w-full bg-slate-900 border border-slate-700 text-white placeholder-gray-400 rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500 outline-none"
                  value={shippingAddress.country}
                  onChange={(e) => setShippingAddress({...shippingAddress, country: e.target.value})}
                />
                <button 
                  disabled={!shippingAddress.address || !shippingAddress.city || !shippingAddress.postalCode || !shippingAddress.country}
                  onClick={() => setStep(2)}
                  className="w-full btn-primary py-4 text-lg font-black uppercase tracking-widest disabled:opacity-50"
                >
                  Confirm Destination
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-8 fade-in">
              <button onClick={() => setStep(1)} className="text-blue-400 text-sm font-bold uppercase tracking-widest hover:underline mb-4">
                 Modify Destination
              </button>

              <div className="space-y-4">
                <h3 className="text-xl font-bold uppercase tracking-tighter text-white">Payment Method</h3>
                <div className="grid grid-cols-2 gap-4">
                 <button 
                    onClick={() => setPaymentMethod('Credit Card')}
                    className={`p-4 rounded-xl border flex items-center justify-center gap-2 font-bold transition-all ${paymentMethod === 'Credit Card' ? 'bg-blue-500/20 border-blue-500 text-blue-400' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'}`}
                  >
                    Credit Card
                  </button>
                  <button 
                    onClick={() => setPaymentMethod('Cash on Delivery')}
                    className={`p-4 rounded-xl border flex items-center justify-center gap-2 font-bold transition-all ${paymentMethod === 'Cash on Delivery' ? 'bg-blue-500/20 border-blue-500 text-blue-400' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'}`}
                  >
                    Cash on Delivery
                  </button>
                </div>
              </div>

              {paymentMethod === 'Credit Card' ? (
                <Elements stripe={stripePromise}>
                  <CheckoutForm cartItems={cartItems} cartTotal={cartTotal} shippingAddress={shippingAddress} />
                </Elements>
              ) : (
                <CODCheckout cartItems={cartItems} cartTotal={cartTotal} shippingAddress={shippingAddress} />
              )}
            </div>
          )}
        </div>

        {/* Right Side: Order Summary */}
        <div className="space-y-8">
            <div className="glass-card p-8 space-y-6 sticky top-32">
                <h3 className="text-2xl font-black uppercase flex items-center gap-2 tracking-tighter">
                    <ReceiptText size={24} className="text-blue-400" /> Manifest Summary
                </h3>
                <div className="max-h-60 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                    {cartItems.map(item => (
                        <div key={item._id} className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                                <img src={item.image} className="w-12 h-12 rounded object-cover" alt="" />
                                <div>
                                    <p className="font-bold text-sm uppercase truncate w-32">{item.name}</p>
                                    <p className="text-xs text-gray-500">{item.qty} units</p>
                                </div>
                            </div>
                            <span className="font-black text-blue-400">${(item.price * item.qty).toFixed(2)}</span>
                        </div>
                    ))}
                </div>
                <div className="border-t border-white/10 pt-6 space-y-3">
                    <div className="flex justify-between text-gray-400 font-medium">
                        <span>Manifest Total</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
