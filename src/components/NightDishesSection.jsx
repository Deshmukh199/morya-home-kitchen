export default function NightDishesSection({ items }) {
  return (
    <section className="mb-12 sm:mb-16 md:mb-20 lg:mb-24 animate-on-scroll" id="night-dishes">
      <div className="text-center mb-8 sm:mb-10 md:mb-12">
        <span
          className="font-label-sm text-xs sm:text-sm uppercase tracking-widest font-bold"
          style={{ color: '#5b21b6' }} /* Darker purple for visibility */
        >
          🌙 Night Specials
        </span>
        <h2
          className="font-headline-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl mt-2 font-bold drop-shadow-md"
          style={{ color: '#3d1c02' }} /* Dark brown */
        >
          Evening &amp; Night Dishes
        </h2>
        <p className="mt-3 text-xs sm:text-sm md:text-base max-w-xl mx-auto" style={{ color: '#4a2c11' }}>
          Warm, nourishing traditional Maharashtrian dishes — perfect for your dinner table. Available from evening onwards.
        </p>
      </div>

      {/* Night-special ambient glow bar */}
      <div
        className="w-full rounded-2xl mb-8 sm:mb-10 flex items-center gap-4 px-5 py-3"
        style={{
          background: 'linear-gradient(90deg, rgba(100,60,160,0.18) 0%, rgba(40,20,80,0.35) 100%)',
          border: '1px solid rgba(180,140,255,0.18)',
        }}
      >
        <span className="text-2xl">🌙</span>
        <p className="text-xs sm:text-sm font-semibold" style={{ color: '#d4b8ff' }}>
          These dishes are prepared fresh every evening. Order by <strong>6:00 PM</strong> for same-night delivery.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-10 md:mb-12">
        {items.map((item, idx) => (
          <a
            key={item.slug}
            href={`/product/${item.slug}`}
            className="product-card-new group"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            {/* ── TOP: Food Image ── */}
            <div className="product-card-img-wrap" style={{ position: 'relative' }}>
              <img
                src={item.image}
                alt={item.title}
                className="product-card-img animate-3d-bounce"
              />

              {/* Night glow overlay */}
              <div
                className="absolute inset-0 opacity-30 pointer-events-none"
                style={{ background: 'linear-gradient(180deg, rgba(60,20,100,0.3) 0%, transparent 60%)' }}
              />

              {/* Tag pill with moon accent */}
              <span
                className="product-card-img-badge"
                style={{ background: 'linear-gradient(135deg, #7c3aed, #4f1f8f)', color: '#e9d5ff' }}
              >
                {item.tag}
              </span>

              {/* Price */}
              <span className="product-card-price-pill">{item.price}</span>
            </div>

            {/* ── BOTTOM: Info Panel ── */}
            <div className="product-card-info">
              <div className="menu-card-sheen" />

              <h3 className="product-card-title">{item.title}</h3>
              <p className="product-card-desc">{item.description}</p>

              <div className="product-card-footer">
                <span className="product-card-explore" style={{ color: '#c084fc' }}>
                  Order Now
                  <svg className="product-card-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-[10px] font-bold opacity-60" style={{ color: '#c4b5fd' }}>
                  🌙 Evening / Night
                </span>
              </div>
            </div>

            {/* Steam effect on hover */}
            <div className="steam-container opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ top: '42%', zIndex: 30 }}>
              <span className="steam-line" style={{ animationDelay: '0.15s' }} />
              <span className="steam-line" style={{ animationDelay: '0.5s' }} />
              <span className="steam-line" style={{ animationDelay: '0.85s' }} />
            </div>
          </a>
        ))}
      </div>

      <div className="text-center">
        <a
          className="inline-flex items-center gap-2 px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-lg sm:rounded-xl font-bold transition-all shadow-lg hover:shadow-xl active:scale-95 text-sm sm:text-base hover:scale-105"
          style={{ background: 'linear-gradient(135deg, #7c3aed, #5b21b6)', color: '#f3e8ff' }}
          href="/menu"
        >
          View Night Dishes Menu
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </a>
      </div>
    </section>
  );
}
