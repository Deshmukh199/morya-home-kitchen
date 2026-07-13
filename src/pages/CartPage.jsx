import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { db } from '../firebase/config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const UPI_ID = 'sanjyot@okaxis'; // Replace with actual

export default function CartPage() {
  const { cartItems, cartTotal, updateQuantity, removeFromCart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({ name: '', phone: '', address: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=${UPI_ID}&pn=Morya%20Home%20Business&am=${cartTotal}&tn=Order%20Payment`;

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return alert('Your cart is empty!');
    if (!customer.name || !customer.phone || !customer.address) return alert('Please fill in all delivery details!');
    
    setIsSubmitting(true);
    const orderId = 'MORYA-' + Math.floor(1000 + Math.random() * 9000);

    const orderData = {
      orderId,
      items: cartItems.map(item => ({ title: item.title, quantity: item.quantity, price: item.price })),
      total: cartTotal,
      customer,
      status: 'Pending',
      createdAt: serverTimestamp()
    };

    try {
      if (db) {
        await addDoc(collection(db, 'orders'), orderData);
      }

      // Format WhatsApp Message
      const itemsList = cartItems.map(i => `▫️ ${i.quantity}x ${i.title} - ₹${i.price * i.quantity}`).join('\n');
      const waMsg = `*New Order: ${orderId}* 🛒\n\n*Customer Details:*\n👤 Name: ${customer.name}\n📞 Phone: ${customer.phone}\n📍 Address: ${customer.address}\n\n*Order Details:*\n${itemsList}\n\n*💰 Total Amount:* ₹${cartTotal}\n\nI have completed the UPI payment. Please confirm my order! 🙏`;
      
      clearCart();
      window.open(`https://wa.me/917066961930?text=${encodeURIComponent(waMsg)}`, '_blank');
      navigate(`/track?id=${orderId}`);

    } catch (err) {
      console.error(err);
      alert('Failed to place order. Please try again.');
      setIsSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <span className="material-symbols-outlined text-[64px] text-on-surface-variant mb-4">shopping_cart</span>
        <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
        <button onClick={() => navigate('/menu')} className="bg-primary text-on-primary px-6 py-3 rounded-lg font-bold hover:bg-primary/90">
          Browse Menu
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen font-body px-4 sm:px-6 md:px-8 py-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-[#fff8f0]">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8">
        
        {/* Left Column: Cart Items & Delivery Details */}
        <div className="space-y-8">
          <div className="glass-card p-6 rounded-2xl">
            <h2 className="text-xl font-bold mb-4">Your Items</h2>
            <div className="space-y-4">
              {cartItems.map(item => (
                <div key={item.slug} className="flex items-center gap-4 border-b border-white/10 pb-4">
                  <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded-lg" />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg leading-tight">{item.title}</h3>
                    <p className="text-primary font-bold">₹{item.price}</p>
                  </div>
                  <div className="flex items-center gap-3 bg-white/10 rounded-lg px-2 py-1">
                    <button onClick={() => updateQuantity(item.slug, item.quantity - 1)} className="font-bold text-xl px-2 hover:text-primary">-</button>
                    <span className="font-bold">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.slug, item.quantity + 1)} className="font-bold text-xl px-2 hover:text-primary">+</button>
                  </div>
                  <button onClick={() => removeFromCart(item.slug)} className="text-red-400 hover:text-red-300 ml-2">
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-4 text-right">
              <span className="text-lg opacity-80">Subtotal: </span>
              <span className="text-2xl font-bold text-primary">₹{cartTotal}</span>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <h2 className="text-xl font-bold mb-4">Delivery Details</h2>
            <form id="checkout-form" onSubmit={handleCheckout} className="space-y-4">
              <div>
                <label className="block text-sm mb-1 opacity-80">Full Name</label>
                <input required type="text" value={customer.name} onChange={e => setCustomer({...customer, name: e.target.value})} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm mb-1 opacity-80">Phone Number (WhatsApp)</label>
                <input required type="tel" value={customer.phone} onChange={e => setCustomer({...customer, phone: e.target.value})} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm mb-1 opacity-80">Complete Delivery Address</label>
                <textarea required rows="3" value={customer.address} onChange={e => setCustomer({...customer, address: e.target.value})} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"></textarea>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Payment & Confirm */}
        <div className="space-y-8">
          <div className="glass-card p-6 rounded-2xl text-center sticky top-24">
            <h2 className="text-xl font-bold mb-6 text-primary">Step 1: Scan & Pay</h2>
            <div className="bg-white p-4 rounded-xl inline-block mb-4 shadow-lg">
              <img src={qrCodeUrl} alt="UPI QR" className="w-48 h-48 mx-auto" />
            </div>
            <p className="text-lg font-bold mb-1">Amount to Pay: ₹{cartTotal}</p>
            <p className="text-sm opacity-80 mb-6">Scan with any UPI App (GPay, PhonePe, Paytm)</p>

            <div className="border-t border-white/10 pt-6">
              <h2 className="text-xl font-bold mb-4 text-green-400">Step 2: Confirm Order</h2>
              <button 
                type="submit" 
                form="checkout-form"
                disabled={isSubmitting}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl shadow-lg transition-transform hover:scale-105 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
                ) : (
                  <span className="material-symbols-outlined">send</span>
                )}
                Confirm Payment & Send Order
              </button>
              <p className="text-xs opacity-70 mt-3">This will securely save your order and open WhatsApp to notify us!</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
