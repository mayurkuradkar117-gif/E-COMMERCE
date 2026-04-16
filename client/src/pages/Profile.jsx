import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { User, Package, CheckCircle, XCircle, Clock } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/orders/myorders', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setOrders(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch orders');
      } finally {
        setLoading(false);
      }
    };
    
    if (user) {
      fetchOrders();
    }
  }, [user]);

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <h1 className="text-5xl font-black italic uppercase tracking-tighter fade-in">Explorer Profile</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* User Card */}
        <div className="lg:col-span-1 space-y-6 fade-in">
          <div className="glass-card p-8 flex flex-col items-center text-center space-y-4">
            <div className="w-24 h-24 bg-blue-500/20 rounded-full flex justify-center items-center text-blue-400">
              <User size={48} />
            </div>
            <h2 className="text-2xl font-bold uppercase">{user.name}</h2>
            <p className="text-gray-400">{user.email}</p>
            <div className="w-full h-px bg-white/10 my-4"></div>
            <p className="text-sm font-medium tracking-widest uppercase text-blue-400">Status: Active</p>
          </div>
        </div>

        {/* Orders List */}
        <div className="lg:col-span-2 space-y-6 fade-in" style={{ animationDelay: '0.1s' }}>
          <h3 className="text-2xl font-bold uppercase tracking-tighter flex items-center gap-2">
            <Package size={24} className="text-blue-400" /> Order History
          </h3>
          
          {loading ? (
            <p className="text-gray-400 font-medium animate-pulse">Retrieving transmission logs...</p>
          ) : error ? (
            <div className="p-4 bg-red-500/10 text-red-400 rounded-xl">
              {error}
            </div>
          ) : orders.length === 0 ? (
            <div className="glass-card p-10 text-center space-y-4">
              <p className="text-gray-400">You haven't initiated any orders yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order._id} className="glass-card p-6 flex flex-col md:flex-row justify-between gap-6 transition-all hover:border-blue-500/50">
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-blue-400 font-bold tracking-wider">ID: {order._id}</p>
                    <p className="text-gray-400 text-sm flex items-center gap-2">
                      <Clock size={14} /> {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                    <p className="font-bold text-lg mt-2">${order.totalPrice.toFixed(2)}</p>
                  </div>
                  
                  <div className="flex flex-col gap-3 justify-center min-w-[200px]">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-400 uppercase tracking-wider text-xs font-bold">Payment</span>
                      {order.isPaid || order.paymentMethod === 'Cash on Delivery' ? (
                        <span className="flex items-center gap-1 text-green-400 bg-green-400/10 px-2 py-1 rounded-md">
                          <CheckCircle size={14} /> {order.paymentMethod === 'Cash on Delivery' ? 'COD' : 'Paid'}
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-red-400 bg-red-400/10 px-2 py-1 rounded-md">
                          <XCircle size={14} /> Pending
                        </span>
                      )}
                    </div>
                    
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-400 uppercase tracking-wider text-xs font-bold">Delivery</span>
                      {order.isDelivered ? (
                        <span className="flex items-center gap-1 text-green-400 bg-green-400/10 px-2 py-1 rounded-md">
                          <CheckCircle size={14} /> Delivered
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-yellow-400 bg-yellow-400/10 px-2 py-1 rounded-md">
                          <Clock size={14} /> Processing
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
