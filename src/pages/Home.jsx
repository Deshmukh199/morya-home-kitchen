import { useState, useEffect, useRef } from 'react';
import MenuSection from '../components/MenuSection';
import BreakfastSection from '../components/BreakfastSection';
import NightDishesSection from '../components/NightDishesSection';
import SpecialtiesSection from '../components/SpecialtiesSection';
import InfoSection from '../components/InfoSection';
import ContactSection from '../components/ContactSection';
import ReviewsSection from '../components/ReviewsSection';
import { menuCards as localMenuCards, breakfastItems as localBreakfastItems, nightDishItems as localNightDishItems, specialtyImages, specialtyCards, orderRules } from '../data/menuData';
import { db } from '../firebase/config';
import { collection, getDocs } from 'firebase/firestore';

const HERO_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1600&q=80',
    alt: 'Authentic Maharashtrian Veg Thali',
    animation: 'slide-ken-burns'
  },
  {
    url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1600&q=80',
    alt: 'Traditional Ghee Snacks',
    animation: 'slide-drift-left'
  },
  {
    url: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1600&q=80',
    alt: 'Festive Indian Sweet Spread — Maharashtrian Desserts',
    animation: 'slide-zoom-burst'
  },
  {
    url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1600&q=80',
    alt: 'Pure Vegetarian Catering Spread',
    animation: 'slide-ken-burns'
  }
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const dragStartX = useRef(null);
  const sliderRef = useRef(null);

  const [menuCards, setMenuCards] = useState(localMenuCards);
  const [breakfastItems, setBreakfastItems] = useState(localBreakfastItems);
  const [nightDishItems, setNightDishItems] = useState(localNightDishItems);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % HERO_IMAGES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchHomeData = async () => {
      if (db) {
        try {
          const snapshot = await getDocs(collection(db, "menu_items"));
          if (!snapshot.empty) {
            const fbItems = snapshot.docs.map(doc => doc.data());
            
            // Map Firebase data to Breakfast structure
            const fbBreakfast = fbItems.filter(i => i.category === 'Breakfast').map(item => ({
              slug: item.slug,
              title: item.title,
              description: item.overview,
              price: `₹${item.price}`,
              image: item.image,
              tag: item.tag || 'BREAKFAST'
            }));
            if (fbBreakfast.length > 0) setBreakfastItems(fbBreakfast);

            // Map Firebase data to Night structure
            const fbNight = fbItems.filter(i => i.category === 'Night Dishes').map(item => ({
              slug: item.slug,
              title: item.title,
              description: item.overview,
              price: `₹${item.price}`,
              image: item.image,
              tag: item.tag || 'NIGHT'
            }));
            if (fbNight.length > 0) setNightDishItems(fbNight);

            // Update prices and text of specific menuCards
            const updatedMenuCards = localMenuCards.map(card => {
              const match = fbItems.find(i => i.slug === card.slug);
              if (match) {
                return { ...card, price: `₹${match.price}`, title: match.title, image: match.image };
              }
              return card;
            });
            setMenuCards(updatedMenuCards);
          }
        } catch (err) {
          console.error("Firebase fetch error", err);
        }
      }
    };
    fetchHomeData();
  }, []);

  // Drag / swipe handlers
  const handleDragStart = (e) => {
    dragStartX.current = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
  };
  const handleDragEnd = (e) => {
    if (dragStartX.current === null) return;
    const endX = e.type === 'touchend' ? e.changedTouches[0].clientX : e.clientX;
    const diff = dragStartX.current - endX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) setActiveSlide(prev => (prev + 1) % HERO_IMAGES.length);
      else setActiveSlide(prev => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length);
    }
    dragStartX.current = null;
  };

  return (
    <>
      <div className="min-h-screen text-on-surface font-body">
        <div className="overflow-hidden">
          <section
            ref={sliderRef}
            className="relative h-[440px] sm:h-[540px] md:h-[640px] flex items-center justify-center text-center px-4 sm:px-6 overflow-hidden select-none"
            onMouseDown={handleDragStart}
            onMouseUp={handleDragEnd}
            onTouchStart={handleDragStart}
            onTouchEnd={handleDragEnd}
            style={{ cursor: 'grab' }}
          >
            {/* Carousel images with crossfade + per-slide animation */}
            {HERO_IMAGES.map((slide, index) => (
              <div
                key={slide.url}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === activeSlide ? 'opacity-100' : 'opacity-0'
                  }`}
              >
                <img
                  alt={slide.alt}
                  src={slide.url}
                  className={`w-full h-full object-cover ${index === activeSlide ? slide.animation : ''
                    }`}
                />
                {/* Slide 3 special: golden sparkle overlay */}
                {index === 2 && index === activeSlide && (
                  <div className="absolute inset-0 slide3-sparkle-overlay pointer-events-none" />
                )}
              </div>
            ))}

            {/* Slide 3 active: warm bokeh ring burst overlay */}
            {activeSlide === 2 && (
              <div className="absolute inset-0 pointer-events-none z-[2] slide3-bokeh-burst" />
            )}

            {/* Gradient overlay */}
            <div className="absolute inset-0 hero-gradient" style={{ zIndex: 3 }} />

            {/* Hero background overlay */}
            <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 4 }}>
            </div>

            <div className="relative max-w-4xl mx-auto px-4 animate-fade-slide-up" style={{ zIndex: 10 }}>
              {/* ── Dark glassmorphic backdrop so text is ALWAYS readable ── */}
              <div className="hero-text-backdrop rounded-2xl sm:rounded-3xl px-6 sm:px-10 md:px-14 py-6 sm:py-8 md:py-10 mx-auto max-w-3xl">
                {/* Slide-specific badge */}
                <span className="inline-block border px-3 py-1 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest mb-3 transition-all duration-700" style={{ background: 'rgba(255,153,51,0.22)', color: '#ffb347', borderColor: 'rgba(255,153,51,0.5)' }}>
                  {activeSlide === 2 ? '🪷 Festive Sweets & Traditional Flavours' : '🌱 100% Pure Vegetarian Homestyle Kitchen'}
                </span>
                <h1 className="font-display text-2xl sm:text-4xl md:text-5xl lg:text-6xl mb-2 sm:mb-3 md:mb-4 font-bold" style={{ color: '#ffffff', textShadow: '0 2px 16px rgba(0,0,0,0.5)' }}>
                  Morya Home Business
                </h1>

                <p className="font-body text-sm sm:text-base md:text-lg mb-4 sm:mb-6 md:mb-8 max-w-2xl mx-auto transition-all duration-700" style={{ color: '#f5decb' }}>
                  {activeSlide === 2
                    ? 'Handcrafted festive sweets & traditional Maharashtrian delicacies made with love and pure desi ghee.'
                    : 'Delicious, authentic, and hygienic home-cooked Maharashtrian culinary delights delivered fresh to your doorstep.'}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
                  <a
                    className="hero-cta-primary shadow-lg px-6 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-xl font-bold text-sm sm:text-base hover:scale-105 transition-transform w-full sm:w-auto text-center"
                    style={{ background: 'linear-gradient(135deg, #ff9933, #ff6600)', color: '#1f1200' }}
                    href="/menu"
                  >
                    Explore Today's Menu
                  </a>
                  <a
                    className="backdrop-blur-md border px-6 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-xl font-bold text-sm sm:text-base transition-all w-full sm:w-auto text-center hover:bg-white/20"
                    style={{ background: 'rgba(255,255,255,0.1)', color: '#ffffff', borderColor: 'rgba(255,255,255,0.35)' }}
                    href="tel:7066961930"
                  >
                    Call to Order (7066961930)
                  </a>
                </div>
              </div>
            </div>

            {/* Slider navigation dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2" style={{ zIndex: 20 }}>
              {HERO_IMAGES.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className={`transition-all duration-300 rounded-full ${index === activeSlide
                    ? 'w-6 h-3 bg-[#ff9933] scale-110'
                    : 'w-3 h-3 bg-white/50 hover:bg-white/80'
                    } ${index === 2 && activeSlide === 2 ? 'ring-2 ring-yellow-300/80' : ''}`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Drag hint */}
            <div className="absolute bottom-14 right-4 text-white/40 text-xs hidden sm:flex items-center gap-1" style={{ zIndex: 20 }}>
              <span>← Drag to browse →</span>
            </div>
          </section>
        </div>

        <div className="w-full px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 lg:py-20 max-w-6xl mx-auto">
          {/* Animated food emoji marquee ticker */}
          <div className="marquee-ticker mb-10 sm:mb-14 overflow-hidden rounded-xl" style={{ background: 'rgba(255,153,51,0.08)', border: '1px solid rgba(255,153,51,0.15)' }}>
            <div className="marquee-track">
              {[...Array(2)].map((_, setIdx) => (
                <span key={setIdx} className="marquee-content">
                  🍛 Veg Thali &nbsp;•&nbsp; 🫓 Fresh Rotis &nbsp;•&nbsp; 🥘 Maharashtrian Specials &nbsp;•&nbsp; 🌶️ Homestyle Spices &nbsp;•&nbsp; 🥣 Dal Khichadi &nbsp;•&nbsp; 🧈 Pure Ghee &nbsp;•&nbsp; 🪷 Festival Sweets &nbsp;•&nbsp; 🫕 Tiffin Service &nbsp;•&nbsp; 🍽️ Daily Menu &nbsp;•&nbsp;
                </span>
              ))}
            </div>
          </div>

          <MenuSection cards={menuCards} />

          {/* ── Animated wave divider ── */}
          <div className="section-divider-wave my-6 sm:my-10" />

          <BreakfastSection items={breakfastItems} />

          {/* ── Spice trail divider ── */}
          <div className="section-divider-spice my-6 sm:my-10">
            <span className="spice-dot" style={{ animationDelay: '0s' }} />
            <span className="spice-dot" style={{ animationDelay: '0.3s' }} />
            <span className="spice-dot" style={{ animationDelay: '0.6s' }} />
            <span className="spice-line" />
            <span className="spice-dot" style={{ animationDelay: '0.9s' }} />
            <span className="spice-dot" style={{ animationDelay: '1.2s' }} />
            <span className="spice-dot" style={{ animationDelay: '1.5s' }} />
          </div>

          <NightDishesSection items={nightDishItems} />

          {/* ── Animated wave divider ── */}
          <div className="section-divider-wave my-6 sm:my-10" />

          <SpecialtiesSection images={specialtyImages} cards={specialtyCards} />

          {/* ── Spice trail divider ── */}
          <div className="section-divider-spice my-6 sm:my-10">
            <span className="spice-dot" style={{ animationDelay: '0s' }} />
            <span className="spice-dot" style={{ animationDelay: '0.4s' }} />
            <span className="spice-dot" style={{ animationDelay: '0.8s' }} />
            <span className="spice-line" />
            <span className="spice-dot" style={{ animationDelay: '1.2s' }} />
            <span className="spice-dot" style={{ animationDelay: '1.6s' }} />
            <span className="spice-dot" style={{ animationDelay: '2.0s' }} />
          </div>

          <ReviewsSection />

          <InfoSection rules={orderRules} />
          <ContactSection />
        </div>
      </div>
    </>
  );
}
