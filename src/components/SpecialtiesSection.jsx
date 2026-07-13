import { useState, useRef, useEffect } from 'react';

export default function SpecialtiesSection({ images, cards }) {
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef(0);
  const currentRotationRef = useRef(0);

  const handleStart = (e) => {
    setIsDragging(true);
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    startXRef.current = clientX;
    currentRotationRef.current = rotation;
  };

  const handleMove = (e) => {
    if (!isDragging) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const deltaX = clientX - startXRef.current;
    // Rotate 1 degree per 2 pixels dragged
    const newRotation = currentRotationRef.current + deltaX * 0.6;
    setRotation(newRotation);
  };

  const handleEnd = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMove);
      window.addEventListener('mouseup', handleEnd);
      window.addEventListener('touchmove', handleMove);
      window.addEventListener('touchend', handleEnd);
    }
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('touchend', handleEnd);
    };
  }, [isDragging]);

  return (
    <section className="relative mb-12 sm:mb-16 md:mb-20 lg:mb-24 animate-on-scroll overflow-visible" id="specialties">
      {/* Liquid Morphing Splash Background */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] sm:w-[480px] h-[350px] sm:h-[480px] liquid-morph-splash pointer-events-none z-0" />

      {/* Stop-Motion Ingredient Loops */}
      <span className="absolute top-4 left-6 text-3xl sm:text-4xl stop-motion-item pointer-events-none z-10" style={{ animationDelay: '0.2s' }}>
        🌶️
      </span>
      <span className="absolute bottom-6 left-12 text-3xl sm:text-4xl stop-motion-item pointer-events-none z-10" style={{ animationDelay: '1.5s' }}>
        🍋
      </span>
      <span className="absolute top-20 right-8 text-3xl sm:text-4xl stop-motion-item pointer-events-none z-10" style={{ animationDelay: '3.1s' }}>
        🌿
      </span>
      <span className="absolute bottom-16 right-16 text-3xl sm:text-4xl stop-motion-item pointer-events-none z-10" style={{ animationDelay: '4.8s' }}>
        🍛
      </span>

      {/* Main Glass Card container */}
      <div className="relative flex flex-col lg:flex-row items-center gap-8 md:gap-12 glass-card-container rounded-2xl md:rounded-3xl overflow-hidden p-6 sm:p-8 md:p-12 z-10">
        
        {/* Left Side: 3D Rotation Orbit (Dish Rotator) */}
        <div className="w-full lg:w-1/2 flex flex-col items-center justify-center space-y-4">
          <span className="bg-primary/20 text-primary border border-primary/30 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest flex items-center gap-1 select-none">
            <span className="material-symbols-outlined text-xs animate-spin">sync</span> Drag to Spin 3D Dish
          </span>

          <div 
            className="dish-3d-container w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center relative select-none"
            onMouseDown={handleStart}
            onTouchStart={handleStart}
          >
            {/* Platter Shadow */}
            <div className="absolute w-[80%] h-[15%] bottom-[5%] bg-black/35 rounded-full blur-xl pointer-events-none" />

            {/* Rotating 3D Dish Wrapper */}
            <div 
              className="dish-3d-rotator w-[90%] h-[90%] relative"
              style={{
                transform: `rotateY(${rotation}deg) rotateX(16deg)`,
                transition: isDragging ? 'none' : 'transform 0.5s cubic-bezier(0.1, 0.8, 0.2, 1)'
              }}
            >
              {/* Platter base */}
              <div className="absolute inset-0 bg-[#3d2516] rounded-full border-4 border-[#52331f] shadow-2xl flex items-center justify-center overflow-hidden">
                {/* Decorative gold trim */}
                <div className="absolute inset-2 border-2 border-amber-500/20 rounded-full" />
                
                {/* Veg Thali Image */}
                <img 
                  alt="Authentic Maharashtrian Veg Thali" 
                  className="w-[96%] h-[96%] object-cover rounded-full pointer-events-none rotate-[30deg]" 
                  src="https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80" 
                />
              </div>

              {/* Aromatic Steam Rising from 3D dish */}
              <div className="steam-container">
                <span className="steam-line"></span>
                <span className="steam-line"></span>
                <span className="steam-line"></span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Info and Glass Cards */}
        <div className="w-full lg:w-1/2 space-y-6">
          <div className="space-y-2">
            <span className="font-label-sm text-xs sm:text-sm uppercase tracking-widest font-bold" style={{ color: '#78350f' }}>Our Specialties</span>
            <h2 className="font-headline-lg text-2xl sm:text-3xl md:text-4xl font-bold drop-shadow-sm" style={{ color: '#3d1c02' }}>Steamed Sweet Modaks &amp; Crispy Snacks</h2>
            <p className="font-body-lg text-sm sm:text-base leading-relaxed font-medium" style={{ color: '#4a2c11' }}>
              Indulge in our traditionally prepared, authentic vegetarian Maharashtrian snack items and sweets. Every dish is cooked using pure ingredients, home-ground spices, and traditional recipes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((card, idx) => (
              <a
                key={card.title}
                href="/menu"
                className="specialty-glass-card group"
                style={{ '--card-delay': `${idx * 0.1}s` }}
              >
                {/* Sheen sweep */}
                <div className="menu-card-sheen" />

                {/* Steam */}
                <div className="steam-container opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="steam-line" style={{ animationDelay: '0.1s' }} />
                  <span className="steam-line" style={{ animationDelay: '0.5s' }} />
                </div>

                <div className="space-y-2 relative z-10">
                  <span className="menu-card-badge">{card.label}</span>
                  <h4 className="font-bold text-base sm:text-lg" style={{ color: '#ffffff' }}>{card.title}</h4>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'rgba(245,222,203,0.82)' }}>{card.text}</p>
                </div>

                <div className="mt-4 relative z-10">
                  <span className="menu-card-explore-btn">
                    View Detail
                    <svg className="menu-card-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </a>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
