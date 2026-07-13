import { useState, useEffect, useMemo } from 'react';
import { db } from '../firebase/config';
import { collection, getDocs, addDoc, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { productItems as localProductItems, breakfastItems, nightDishItems, menuCards } from '../data/menuData';

export default function Admin() {
  const [activeTab, setActiveTab] = useState('menu'); // 'menu' or 'orders'
  const [items, setItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Form State
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: 'Meals',
    image: '',
    overview: '',
    availability: '',
    tag: ''
  });

  useEffect(() => {
    if (activeTab === 'menu') {
      fetchItems();
    } else {
      fetchOrders();
    }
  }, [activeTab]);

  const fetchOrders = async () => {
    if (!db) return;
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, "orders"));
      // Sort orders by createdAt descending (newest first)
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })).sort((a, b) => b.createdAt - a.createdAt);
      setOrders(data);
    } catch (err) {
      console.error(err);
      setError('Could not fetch orders.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    if (!db) return;
    try {
      await updateDoc(doc(db, "orders", orderId), { status: newStatus });
      fetchOrders();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const fetchItems = async () => {
    if (!db) {
      setError('Firebase is not configured! Check src/firebase/config.js');
      setLoading(false);
      return;
    }

    try {
      const querySnapshot = await getDocs(collection(db, "menu_items"));
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!db) return;

    try {
      const formattedData = {
        ...formData,
        price: parseFloat(formData.price) || formData.price,
        slug: formData.title.toLowerCase().replace(/ /g, '-')
      };

      if (isEditing) {
        await updateDoc(doc(db, "menu_items", currentId), formattedData);
        setIsEditing(false);
        setCurrentId(null);
      } else {
        await addDoc(collection(db, "menu_items"), formattedData);
      }

      setFormData({
        title: '', price: '', category: 'Meals', image: '', overview: '', availability: '', tag: ''
      });
      fetchItems();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (item) => {
    setIsEditing(true);
    setCurrentId(item.id);
    setFormData({
      title: item.title || '',
      price: item.price || '',
      category: item.category || 'Meals',
      image: item.image || '',
      overview: item.overview || item.description || '',
      availability: item.availability || '',
      tag: item.tag || ''
    });
  };

  const handleDelete = async (id) => {
    if (!db || !window.confirm("Are you sure?")) return;
    try {
      await deleteDoc(doc(db, "menu_items", id));
      fetchItems();
    } catch (err) {
      setError(err.message);
    }
  };

  // Migrate hardcoded data to Firebase
  const migrateData = async () => {
    if (!db) return;
    if (!window.confirm("This will upload all items from menuData.js into Firebase. Proceed?")) return;

    try {
      setLoading(true);
      // We will upload productItems as the primary database
      for (const item of localProductItems) {
        await addDoc(collection(db, "menu_items"), item);
      }
      alert('Data Migration Complete!');
      fetchItems();
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 px-4 sm:px-8 pb-16 font-body" style={{ background: 'rgba(12, 7, 3, 0.95)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
          <div className="flex bg-white/20 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('menu')}
              className={`px-6 py-2 rounded-md font-bold text-sm transition-all ${activeTab === 'menu' ? 'bg-[#ff9933] text-[#1f1200] shadow-md' : 'hover:bg-white/10'}`}
            >
              Menu Items
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-6 py-2 rounded-md font-bold text-sm transition-all ${activeTab === 'orders' ? 'bg-[#ff9933] text-[#1f1200] shadow-md' : 'hover:bg-white/10'}`}
            >
              Live Orders
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {activeTab === 'menu' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="glass-card p-6 rounded-2xl h-fit">
              <h2 className="text-xl font-bold mb-4">{isEditing ? 'Edit Item' : 'Add New Item'}</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Title</label>
                  <input required type="text" name="title" value={formData.title} onChange={handleChange} className="w-full rounded-md border-gray-300 text-gray-900 px-3 py-2" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Price</label>
                    <input required type="text" name="price" value={formData.price} onChange={handleChange} className="w-full rounded-md border-gray-300 text-gray-900 px-3 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Category</label>
                    <select name="category" value={formData.category} onChange={handleChange} className="w-full rounded-md border-gray-300 text-gray-900 px-3 py-2">
                      <option value="Meals">Meals</option>
                      <option value="Breakfast">Breakfast</option>
                      <option value="Night Dishes">Night Dishes</option>
                      <option value="Tiffin">Tiffin</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Image URL</label>
                  <input required type="url" name="image" value={formData.image} onChange={handleChange} className="w-full rounded-md border-gray-300 text-gray-900 px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Overview / Description</label>
                  <textarea required name="overview" value={formData.overview} onChange={handleChange} rows="3" className="w-full rounded-md border-gray-300 text-gray-900 px-3 py-2"></textarea>
                </div>
                <button type="submit" className="w-full py-3 rounded-lg font-bold shadow-md hover:scale-105 transition-transform" style={{ background: '#e67300', color: '#fff' }}>
                  {isEditing ? 'Update Item' : 'Save Item'}
                </button>
                {isEditing && (
                  <button type="button" onClick={() => { setIsEditing(false); setFormData({ title: '', price: '', category: 'Meals', image: '', overview: '', availability: '', tag: '' }) }} className="w-full py-2 text-sm text-center">
                    Cancel Edit
                  </button>
                )}
              </form>
            </div>

            {/* List Section */}
            <div className="lg:col-span-2">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold" style={{ color: '#3d1c02' }}>Menu Items</h2>
                {items.length === 0 && !error && (
                  <button onClick={migrateData} className="px-4 py-2 bg-blue-600 text-white rounded shadow text-sm font-bold hover:bg-blue-700">
                    Import Local Data
                  </button>
                )}
              </div>

              {loading ? (
                <p>Loading items...</p>
              ) : items.length === 0 ? (
                <div className="glass-card-container p-8 text-center rounded-2xl">
                  <p>No items found in the database. Use the form to add one, or import the local data.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {items.map(item => (
                    <div key={item.id} className="glass-card-container p-4 rounded-xl flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-bold text-lg">{item.title}</h3>
                          <span className="font-bold" style={{ color: '#ff9933' }}>₹{item.price}</span>
                        </div>
                        <span className="inline-block px-2 py-1 bg-white/10 rounded text-xs mb-2">{item.category}</span>
                        <p className="text-sm opacity-80 line-clamp-2">{item.overview}</p>
                      </div>
                      <div className="flex gap-2 mt-4 pt-4 border-t border-white/10">
                        <button onClick={() => handleEdit(item)} className="text-sm text-blue-300 hover:text-blue-200">Edit</button>
                        <button onClick={() => handleDelete(item.id)} className="text-sm text-red-400 hover:text-red-300 ml-auto">Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="glass-card p-6 rounded-3xl">
            <h2 className="text-2xl font-bold mb-6 text-primary">Live Orders</h2>
            {loading ? (
              <p>Loading orders...</p>
            ) : orders.length === 0 ? (
              <p className="opacity-80">No orders found.</p>
            ) : (
              <div className="space-y-4">
                {orders.map(order => (
                  <div key={order.id} className="bg-white/5 border border-white/10 p-5 rounded-2xl flex flex-col md:flex-row justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold">{order.orderId}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${order.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-500' :
                          order.status === 'Preparing' ? 'bg-blue-500/20 text-blue-400' :
                            order.status === 'Out for Delivery' ? 'bg-orange-500/20 text-orange-400' :
                              order.status === 'Cancelled' ? 'bg-red-500/20 text-red-500' :
                                'bg-green-500/20 text-green-400'
                          }`}>
                          {order.status}
                        </span>
                      </div>
                      <p className="text-sm opacity-80 mb-1">👤 {order.customer?.name} • 📞 {order.customer?.phone}</p>
                      <p className="text-sm opacity-80 mb-3">📍 {order.customer?.address}</p>
                      <div className="text-sm bg-black/20 p-3 rounded-lg mb-3">
                        {order.items?.map((item, idx) => (
                          <div key={idx} className="flex justify-between">
                            <span>{item.quantity}x {item.title}</span>
                          </div>
                        ))}
                        <div className="border-t border-white/10 mt-2 pt-2 font-bold text-primary">
                          Total: ₹{order.total}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 min-w-[200px]">
                      <label className="text-xs uppercase font-bold opacity-70">Update Status</label>
                      <select
                        value={order.status}
                        onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                        className="bg-white/10 border border-white/20 text-white rounded-lg px-3 py-2 mb-2 focus:outline-none"
                      >
                        <option value="Pending" className="text-black">Pending</option>
                        <option value="Preparing" className="text-black">Preparing</option>
                        <option value="Out for Delivery" className="text-black">Out for Delivery</option>
                        <option value="Completed" className="text-black">Completed</option>
                        <option value="Cancelled" className="text-black">Cancelled</option>
                      </select>

                      <a
                        href={`https://wa.me/91${order.customer?.phone}?text=${encodeURIComponent(`Hi ${order.customer?.name},\n\nUpdate on your order *${order.orderId}*:\nYour order is currently: *${order.status}*\n\nTrack live status here: ${window.location.origin}/track?id=${order.orderId}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-center bg-[#25D366] text-white text-xs font-bold py-2 rounded-lg hover:bg-[#1da851] transition-colors flex items-center justify-center gap-1 mt-auto"
                      >
                        <span className="material-symbols-outlined text-[16px]">chat</span>
                        WhatsApp Update
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
