import { Link } from 'react-router-dom';

export default function MenuSection({ cards }) {
  return (
    <section className="mb-12 sm:mb-16 md:mb-20 lg:mb-24 animate-on-scroll" id="menu">
      <div className="text-center mb-8 sm:mb-10 md:mb-12">
        <span
          className="font-label-sm text-xs sm:text-sm uppercase tracking-widest font-bold"
          style={{ color: '#78350f' }}
        >
          Our Menu
        </span>
        <h2
          className="font-headline-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl mt-2 font-bold drop-shadow-sm"
          style={{ color: '#3d1c02' }}
        >
          Authentic Maharashtrian Flavors
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {cards.map((card, cardIdx) => (
          <a
            key={card.title}
            href={card.slug ? `/product/${card.slug}` : '/menu'}
            className="product-card-new group"
            style={{ animationDelay: `${cardIdx * 0.1}s` }}
          >
            {/* ── TOP: Food Image ── */}
            <div className="product-card-img-wrap">
              {card.image ? (
                <img
                  src={card.image}
                  alt={card.title}
                  className="product-card-img animate-3d-bounce"
                />
              ) : (
                /* No image fallback – decorative food pattern */
                <div className="product-card-img-fallback">
                  <span style={{ fontSize: '4rem' }}>🍛</span>
                </div>
              )}

              {/* Badge over image corner */}
              {card.label && (
                <span className="product-card-img-badge">✦ {card.label}</span>
              )}

              {/* Price pill over image */}
              {card.price && (
                <span className="product-card-price-pill">{card.price}</span>
              )}
            </div>

            {/* ── BOTTOM: Info Panel ── */}
            <div className="product-card-info">
              {/* Sheen on hover */}
              <div className="menu-card-sheen" />

              <h3 className="product-card-title">{card.title}</h3>

              {card.description && (
                <p className="product-card-desc">{card.description}</p>
              )}

              {card.features && (
                <ul className="product-card-features">
                  {card.features.slice(0, 4).map((f) => (
                    <li key={f} className="product-card-feature-item">
                      <span className="product-card-check">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
              )}

              {card.extras && (
                <div className="product-card-extras">
                  {card.extras.map((extra) => (
                    <div key={extra.name} className="product-card-extra-row">
                      <span>{extra.name}</span>
                      <span className="product-card-extra-price">{extra.price}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* CTA footer */}
              <div className="product-card-footer">
                <span className="product-card-explore">
                  Explore
                  <svg className="product-card-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {card.ctaLabel && (
                  <span style={{ fontSize: '0.7rem', color: 'rgba(245,222,203,0.5)' }}>{card.ctaLabel}</span>
                )}
              </div>
            </div>

            {/* Steam on hover */}
            <div className="steam-container opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ top: '42%', zIndex: 30 }}>
              <span className="steam-line" style={{ animationDelay: '0.1s' }} />
              <span className="steam-line" style={{ animationDelay: '0.5s' }} />
              <span className="steam-line" style={{ animationDelay: '0.9s' }} />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
