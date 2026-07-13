import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { db } from '../firebase/config';
import { collection, query, where, getDocs } from 'firebase/firestore';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const STATUS_STEPS = ['Pending', 'Preparing', 'Out for Delivery', 'Completed'];

export default function TrackOrder() {
  const queryParam = useQuery();
  const initialId = queryParam.get('id') || '';
  const navigate = useNavigate();

  const [orderId, setOrderId] = useState(initialId);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(!!initialId);
  const [error, setError] = useState('');

  const fetchOrder = async (idToFetch) => {
    if (!idToFetch) return;
    setLoading(true);
    setError('');
    setOrder(null);
    try {
      const q = query(collection(db, 'orders'), where('orderId', '==', idToFetch.trim()));
      const querySnapshot = await getDocs(q);
      
      if (querySnapshot.empty) {
        setError('Order not found. Please check your Order ID.');
      } else {
        setOrder(querySnapshot.docs[0].data());
      }
    } catch (err) {
      console.error(err);
      setError('Could not fetch order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialId) {
      fetchOrder(initialId);
    }
  }, [initialId]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (orderId) {
      navigate(`/track?id=${orderId}`);
    }
  };

  return (
    <div className="min-h-screen font-body px-4 py-12 max-w-3xl mx-auto text-center">
      <span className="material-symbols-outlined text-[64px] text-primary mb-4">local_shipping</span>
      <h1 className="text-3xl font-bold mb-8 text-[#fff8f0]">Track Your Order</h1>

      <form onSubmit={handleSearch} className="mb-12 flex gap-2 max-w-md mx-auto">
        <input 
          type="text" 
          placeholder="Enter Order ID (e.g. MORYA-1234)"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value.toUpperCase())}
          className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
        />
        <button type="submit" className="bg-primary text-[#1f1200] px-6 py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors shadow-md">
          Track
        </button>
      </form>

      {loading && (
        <div className="flex justify-center my-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2" style={{ borderColor: '#ff9933' }}></div>
        </div>
      )}

      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-100 p-4 rounded-xl mb-8">
          {error}
        </div>
      )}

      {order && (
        <div className="glass-card p-6 sm:p-8 rounded-3xl text-left shadow-2xl">
          <div className="flex justify-between items-start border-b border-white/10 pb-6 mb-6">
            <div>
              <p className="text-sm opacity-80 uppercase tracking-widest font-bold">Order Details</p>
              <h2 className="text-2xl font-bold text-primary mt-1">{order.orderId}</h2>
              <p className="text-sm mt-2">Customer: {order.customer.name}</p>
            </div>
            <div className="text-right">
              <p className="text-sm opacity-80">Total Amount</p>
              <p className="text-2xl font-bold text-[#fff8f0]">₹{order.total}</p>
            </div>
          </div>

          {/* Tracking Timeline or Cancelled State */}
          <div className="mb-8">
            {order.status === 'Cancelled' ? (
              <div className="bg-red-500/20 border border-red-500/50 p-6 rounded-2xl text-center">
                <span className="material-symbols-outlined text-[48px] text-red-400 mb-2">cancel</span>
                <h3 className="font-bold text-xl text-red-100">Order Cancelled</h3>
                <p className="text-sm text-red-200 mt-2">This order has been cancelled. If a payment was made, refunds will be processed according to our policy.</p>
              </div>
            ) : (
              <>
                <h3 className="font-bold text-lg mb-6">Live Status</h3>
                <div className="relative flex justify-between items-center w-full before:absolute before:inset-0 before:top-1/2 before:-translate-y-1/2 before:h-1 before:bg-white/10 before:w-full z-0">
                  {STATUS_STEPS.map((step, index) => {
                    const currentStepIndex = STATUS_STEPS.indexOf(order.status);
                    const isCompleted = index <= currentStepIndex;
                    const isActive = index === currentStepIndex;
                    
                    return (
                      <div key={step} className="relative z-10 flex flex-col items-center gap-2">
                        <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border-4 border-[#120b06] transition-colors duration-500 ${isCompleted ? 'bg-primary' : 'bg-white/20'}`}>
                          {isCompleted && <span className="material-symbols-outlined text-[12px] sm:text-[16px] text-[#1f1200] font-bold">check</span>}
                        </div>
                        <span className={`text-[10px] sm:text-xs font-bold whitespace-nowrap absolute -bottom-6 ${isActive ? 'text-primary' : isCompleted ? 'text-white' : 'text-white/40'}`}>
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>
                {/* Active Progress Bar */}
                <div 
                  className="absolute h-1 bg-primary transition-all duration-1000 -mt-[14px]" 
                  style={{ width: `${(STATUS_STEPS.indexOf(order.status) / (STATUS_STEPS.length - 1)) * 100}%` }}
                />
              </>
            )}
          </div>

          <div className="mt-12 bg-white/5 rounded-xl p-4 sm:p-6">
            <h3 className="font-bold mb-4 border-b border-white/10 pb-2">Items Ordered</h3>
            <ul className="space-y-2 mb-6">
              {order.items.map((item, idx) => (
                <li key={idx} className="flex justify-between text-sm sm:text-base">
                  <span>{item.quantity}x {item.title}</span>
                  <span className="font-bold">₹{item.price * item.quantity}</span>
                </li>
              ))}
            </ul>
            
            {order.status !== 'Completed' && order.status !== 'Cancelled' && (
              <div className="border-t border-white/10 pt-6 text-center">
                <p className="text-sm opacity-80 mb-3">Need to change or cancel your order?</p>
                <a 
                  href={`https://wa.me/917066961930?text=${encodeURIComponent(`Hi Morya Home Business,\n\nI need to request a cancellation or change for my order:\n*Order ID:* ${order.orderId}\n\nPlease let me know if this is possible. Thank you!`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-red-500/50 text-red-300 hover:bg-red-500/10 px-4 py-2 rounded-lg text-sm font-bold transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">support_agent</span>
                  Request Cancellation via WhatsApp
                </a>
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
}
