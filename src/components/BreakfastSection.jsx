export default function BreakfastSection({ items }) {
  return (
    <section className="mb-12 sm:mb-16 md:mb-20 lg:mb-24 animate-on-scroll" id="breakfast">
      <div className="text-center mb-8 sm:mb-10 md:mb-12">
        <span
          className="font-label-sm text-xs sm:text-sm uppercase tracking-widest font-bold"
          style={{ color: '#78350f' }}
        >
          Breakfast
        </span>
        <h2
          className="font-headline-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl mt-2 font-bold drop-shadow-sm"
          style={{ color: '#3d1c02' }}
        >
          Breakfast Specials
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-10 md:mb-12">
        {items.map((item, idx) => (
          <a
            key={item.title}
            href={`/product/${item.slug}`}
            className="product-card-new group"
            style={{ animationDelay: `${idx * 0.08}s` }}
          >
            {/* ── TOP: Food Image ── */}
            <div className="product-card-img-wrap">
              <img
                src={item.image}
                alt={item.title}
                className="product-card-img animate-3d-bounce"
              />
              {/* Tag pill */}
              <span className="product-card-img-badge">{item.tag}</span>
              {/* Price */}
              <span className="product-card-price-pill">{item.price}</span>
            </div>

            {/* ── BOTTOM: Info Panel ── */}
            <div className="product-card-info">
              <div className="menu-card-sheen" />

              <h3 className="product-card-title">{item.title}</h3>
              <p className="product-card-desc">{item.description}</p>

              <div className="product-card-footer">
                <span className="product-card-explore">
                  Explore
                  <svg className="product-card-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </div>

            {/* Steam */}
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
          style={{ background: '#ff9933', color: '#1f1200' }}
          href="/menu"
        >
          View Breakfast Menu
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </a>
      </div>
    </section>
  );
}
