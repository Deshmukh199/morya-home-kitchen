import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { db } from '../firebase/config';
import { collection, getDocs } from 'firebase/firestore';
import { productItems as localProductItems } from '../data/menuData';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenu = async () => {
      if (db) {
        try {
          const snapshot = await getDocs(collection(db, "menu_items"));
          if (!snapshot.empty) {
            setItems(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
            setLoading(false);
            return;
          }
        } catch (err) {
          console.error("Firebase fetch error", err);
        }
      }
      setItems(localProductItems);
      setLoading(false);
    };
    fetchMenu();
  }, []);

  const categories = ['All', ...new Set(items.map(item => item.category))];

  const filteredItems = activeCategory === 'All' 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen font-body">
      <section className="px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 lg:py-20 max-w-6xl mx-auto">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-8 sm:mb-10 md:mb-12">
          <div>
            <span className="font-label-sm text-xs sm:text-sm uppercase tracking-widest font-bold" style={{ color: '#ff9933' }}>Explore Menu</span>
            <h1 className="font-headline-lg text-lg sm:text-2xl md:text-3xl lg:text-4xl mt-2 font-bold drop-shadow-md" style={{ color: '#3d1c02' }}>Choose a meal, then customize your order.</h1>
          </div>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-3 rounded-lg sm:rounded-xl font-bold text-sm sm:text-base whitespace-nowrap w-full sm:w-auto justify-center sm:justify-start transition-all hover:scale-105 active:scale-95 shadow-md"
            style={{ background: '#ff9933', color: '#1f1200' }}
          >
            ← Back
          </a>
        </div>

        <div className="flex flex-wrap gap-2 mb-8 sm:mb-10 md:mb-12">
          {categories.map(category => (
            <button 
              key={category} 
              onClick={() => setActiveCategory(category)}
              className={`px-3 sm:px-4 py-2 rounded-full glass-card-container text-xs sm:text-sm font-bold ${activeCategory === category ? 'ring-2 ring-[#ff9933]' : ''}`} 
              style={{ color: '#ff9933' }}
            >
              {category}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2" style={{ borderColor: '#ff9933' }}></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {filteredItems.map(product => (
              <a key={product.slug} href={`/product/${product.slug}`} className="group product-card">
                <div className="product-card-inner rounded-lg sm:rounded-2xl overflow-hidden glass-card shadow-sm hover:shadow-lg transition-shadow flex flex-col justify-between h-[380px] sm:h-[420px]">
                  <div className="relative h-36 sm:h-44 md:h-48 overflow-hidden shrink-0">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-2 sm:left-4 top-2 sm:top-4 bg-primary-container text-on-primary-container px-2 sm:px-3 py-1 text-[10px] sm:text-[12px] font-bold uppercase rounded-full">
                      {product.category}
                    </span>
                  </div>

                  <div className="p-3 sm:p-4 md:p-5 flex flex-col justify-between flex-grow">
                    <div className="space-y-1">
                      <div className="flex justify-between items-start gap-2">
                        <h2 className="font-title-md text-sm sm:text-base md:text-lg text-secondary font-bold line-clamp-1">{product.title}</h2>
                        <span className="block font-price-display text-base sm:text-lg md:text-xl text-primary whitespace-nowrap">₹{product.price}</span>
                      </div>
                      <p className="text-on-surface-variant text-xs sm:text-sm line-clamp-2">{product.overview}</p>
                    </div>
                    
                    <div className="flex justify-between items-center gap-2 mt-2 pt-2 border-t border-outline-variant/20">
                      <div className="flex flex-wrap gap-1">
                        {product.tags && product.tags.slice(0, 2).map(tag => (
                          <span key={tag} className="rounded-full bg-secondary-container/10 px-2 py-0.5 text-[9px] sm:text-[10px] text-secondary-container font-bold">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="text-[10px] sm:text-xs text-on-surface-variant font-semibold">{product.availability}</span>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
