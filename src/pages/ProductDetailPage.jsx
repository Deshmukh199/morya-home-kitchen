import { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { db } from '../firebase/config';
import { collection, getDocs } from 'firebase/firestore';
import { productItems as localProductItems } from '../data/menuData';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      if (db) {
        try {
          const snapshot = await getDocs(collection(db, "menu_items"));
          const found = snapshot.docs.map(doc => doc.data()).find(p => p.slug === slug);
          if (found) {
            setProduct(found);
            setLoading(false);
            return;
          }
        } catch (err) {
          console.error("Firebase error", err);
        }
      }
      setProduct(localProductItems.find(p => p.slug === slug));
      setLoading(false);
    };
    fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2" style={{ borderColor: '#ff9933' }}></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen text-on-surface font-body px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-secondary text-lg sm:text-xl font-bold">Product not found.</p>
          <a href="/menu" className="inline-flex mt-6 px-4 sm:px-6 py-2 sm:py-3 bg-primary-container text-on-primary-container rounded-full font-bold hover:bg-primary transition-all text-sm sm:text-base">
            Return to Menu
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen font-body">
      <section className="px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 lg:py-20 max-w-6xl mx-auto">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8 sm:mb-10 md:mb-12">
          <div>
            <span className="font-label-sm text-xs sm:text-sm uppercase tracking-widest font-bold" style={{ color: '#ff9933' }}>Dish Details</span>
            <h1 className="font-headline-lg text-lg sm:text-2xl md:text-3xl lg:text-4xl mt-2 font-bold drop-shadow-md" style={{ color: '#fff8f0' }}>{product.title}</h1>
          </div>
          <a
            href="/menu"
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-3 rounded-lg sm:rounded-xl font-bold text-sm sm:text-base whitespace-nowrap w-full sm:w-auto justify-center sm:justify-start transition-all hover:scale-105 active:scale-95 shadow-md"
            style={{ background: '#ff9933', color: '#1f1200' }}
          >
            ← Back to Menu
          </a>
        </div>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1.3fr_0.9fr]">
          <div className="rounded-lg sm:rounded-2xl lg:rounded-3xl overflow-hidden glass-card-container shadow-lg sm:shadow-2xl border border-outline-variant">
            <img src={product.image} alt={product.title} className="w-full h-48 sm:h-80 md:h-96 lg:h-[520px] object-cover" />
          </div>

          <div className="space-y-4 sm:space-y-6">
            <div className="rounded-xl sm:rounded-2xl lg:rounded-3xl glass-card p-4 sm:p-6 lg:p-8 shadow-sm">
              <div className="flex flex-wrap gap-2 sm:gap-3 mb-4 sm:mb-5">
                <span className="rounded-full bg-primary-container/15 px-3 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm font-semibold text-primary">{product.category}</span>
                <span className="rounded-full bg-secondary-container/10 px-3 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm font-semibold text-secondary">{product.availability}</span>
              </div>

              <p className="font-body-lg text-xs sm:text-sm md:text-base text-on-surface-variant leading-relaxed">{product.overview}</p>
              <div className="mt-4 sm:mt-6 space-y-2 sm:space-y-3">
                {product.details.map(detail => (
                  <div key={detail} className="flex items-start gap-2 sm:gap-3">
                    <span className="mt-1 material-symbols-outlined text-primary text-sm">check_circle</span>
                    <p className="text-xs sm:text-sm md:text-base">{detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl sm:rounded-2xl lg:rounded-3xl glass-card p-4 sm:p-6 lg:p-8 shadow-sm">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-on-surface-variant font-semibold">Price</p>
                    <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mt-1">₹{product.price}</p>
                  </div>
                  <div className="inline-flex items-center gap-2 sm:gap-3 rounded-full border border-outline-variant glass-card-container px-3 sm:px-4 py-2 sm:py-3">
                    <button
                      type="button"
                      className="px-2 sm:px-3 py-1 sm:py-2 rounded-full bg-secondary-container/10 text-secondary-container font-bold hover:bg-secondary-container/15 text-sm sm:text-base"
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    >
                      -
                    </button>
                    <span className="min-w-[2rem] text-center font-bold text-sm sm:text-base">{quantity}</span>
                    <button
                      type="button"
                      className="px-2 sm:px-3 py-1 sm:py-2 rounded-full bg-secondary-container/10 text-secondary-container font-bold hover:bg-secondary-container/15 text-sm sm:text-base"
                      onClick={() => setQuantity(q => q + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      addToCart(product, quantity);
                      navigate('/cart');
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg sm:rounded-2xl bg-primary-container px-4 sm:px-6 py-3 sm:py-4 text-white font-bold shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 text-sm sm:text-base"
                  >
                    <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                    Add to Cart • ₹{product.price * quantity}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
