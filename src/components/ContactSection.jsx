import { useEffect, useRef } from 'react';

export default function ContactSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.contact-reveal').forEach((el, i) => {
              el.style.transitionDelay = `${i * 0.12}s`;
              el.classList.add('revealed');
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden rounded-2xl sm:rounded-3xl mx-2 sm:mx-0 my-4"
      style={{ background: 'linear-gradient(135deg, #1a0800 0%, #2d1200 40%, #1a0800 100%)' }}
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="contact-blob contact-blob-1" />
        <div className="contact-blob contact-blob-2" />
        <div className="contact-blob contact-blob-3" />
        {/* Rangoli-inspired ring decorations */}
        <div className="absolute top-4 right-8 w-32 h-32 rounded-full border border-[#ff9933]/10 contact-ring" />
        <div className="absolute top-6 right-10 w-20 h-20 rounded-full border border-[#ff9933]/15 contact-ring" style={{ animationDelay: '0.5s' }} />
        <div className="absolute bottom-4 left-8 w-28 h-28 rounded-full border border-[#ff9933]/10 contact-ring" style={{ animationDelay: '1s' }} />
        {/* Floating dots */}
        <div className="absolute top-1/3 left-[15%] w-2 h-2 rounded-full bg-[#ff9933]/30 contact-float-dot" />
        <div className="absolute top-2/3 right-[20%] w-1.5 h-1.5 rounded-full bg-orange-400/20 contact-float-dot" style={{ animationDelay: '1.2s' }} />
        <div className="absolute top-1/2 left-[40%] w-1 h-1 rounded-full bg-yellow-400/25 contact-float-dot" style={{ animationDelay: '0.6s' }} />
      </div>

      {/* Top border glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ff9933]/60 to-transparent" />

      <div className="relative z-10 px-6 sm:px-10 md:px-16 py-10 sm:py-14 md:py-16">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 contact-reveal">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] px-4 py-1.5 rounded-full mb-4"
            style={{ background: 'rgba(255,153,51,0.12)', color: '#ff9933', border: '1px solid rgba(255,153,51,0.3)' }}>
            📞 Get In Touch
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2"
            style={{ color: '#ff9933', fontFamily: 'var(--font-display, serif)', textShadow: '0 0 40px rgba(255,153,51,0.4)' }}>
            Contact Us
          </h2>
          <p className="text-sm sm:text-base" style={{ color: 'rgba(245,222,203,0.65)' }}>
            We're just a call away — homemade goodness at your fingertips
          </p>
        </div>

        {/* Main phone CTA */}
        <div className="text-center mb-8 sm:mb-10 contact-reveal">
          <a
            href="tel:7066961930"
            className="group inline-flex flex-col items-center gap-1 contact-phone-link"
          >
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight group-hover:tracking-wide transition-all duration-500 contact-phone-pulse"
              style={{ color: '#ffffff', fontFamily: 'var(--font-display, serif)', textShadow: '0 0 60px rgba(255,153,51,0.5)' }}>
              70 66 96 19 30
            </span>
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full mt-2 transition-all duration-300 group-hover:scale-105"
              style={{ background: 'rgba(255,153,51,0.18)', color: '#ffb84d', border: '1px solid rgba(255,153,51,0.35)' }}>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse inline-block" />
              Tap to Call Now
            </span>
          </a>
        </div>

        {/* Info cards row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
          {/* Hours card */}
          <div className="contact-reveal contact-info-card rounded-xl p-4 text-center"
            style={{ background: 'rgba(255,153,51,0.07)', border: '1px solid rgba(255,153,51,0.18)' }}>
            <div className="text-2xl mb-2">🕗</div>
            <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: '#ff9933' }}>Order Hours</p>
            <p className="text-sm" style={{ color: '#f5decb' }}>7:00 AM – 9:00 PM</p>
            <p className="text-xs mt-1" style={{ color: 'rgba(245,222,203,0.5)' }}>Daily / All week</p>
          </div>

          {/* Location card */}
          <div className="contact-reveal contact-info-card rounded-xl p-4 text-center"
            style={{ background: 'rgba(255,153,51,0.07)', border: '1px solid rgba(255,153,51,0.18)' }}>
            <div className="text-2xl mb-2">📍</div>
            <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: '#ff9933' }}>Location</p>
            <p className="text-sm" style={{ color: '#f5decb' }}>Home Delivery</p>
            <p className="text-xs mt-1" style={{ color: 'rgba(245,222,203,0.5)' }}>Pune & nearby areas</p>
          </div>

          {/* Speciality card */}
          <div className="contact-reveal contact-info-card rounded-xl p-4 text-center"
            style={{ background: 'rgba(255,153,51,0.07)', border: '1px solid rgba(255,153,51,0.18)' }}>
            <div className="text-2xl mb-2">🌱</div>
            <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: '#ff9933' }}>Cuisine</p>
            <p className="text-sm" style={{ color: '#f5decb' }}>100% Pure Veg</p>
            <p className="text-xs mt-1" style={{ color: 'rgba(245,222,203,0.5)' }}>Authentic Maharashtrian</p>
          </div>
        </div>

        {/* Bottom tagline */}
        <div className="text-center contact-reveal">
          <p className="text-sm sm:text-base italic" style={{ color: 'rgba(245,222,203,0.55)' }}>
            "Call us today to experience the taste of home." 🏡
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <a href="tel:7066961930"
              className="px-6 py-2.5 rounded-lg font-bold text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95"
              style={{ background: 'linear-gradient(135deg, #ff9933, #e67300)', color: '#1f1200', boxShadow: '0 4px 20px rgba(255,153,51,0.35)' }}>
              📞 Call Now
            </a>
            <a
              href={`https://wa.me/917066961930?text=${encodeURIComponent('*New Inquiry 🍽️*\nHi *Morya Home Business*! 🪔\n\nI was exploring your website and I\'m interested in placing an order. Could you please share:\n✅ Today\'s menu details\n✅ Delivery availability\n\nLooking forward to it! 😋')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg font-bold text-sm transition-all duration-300 hover:scale-105 active:scale-95"
              style={{ background: '#25D366', color: '#ffffff', boxShadow: '0 4px 20px rgba(37, 211, 102, 0.35)' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp
            </a>
            <a href="/menu"
              className="px-6 py-2.5 rounded-lg font-bold text-sm transition-all duration-300 hover:scale-105 active:scale-95"
              style={{ background: 'rgba(255,255,255,0.07)', color: '#f5decb', border: '1px solid rgba(255,255,255,0.15)' }}>
              🍛 View Menu
            </a>
          </div>
        </div>
      </div>

      {/* Bottom border glow */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ff9933]/40 to-transparent" />
    </section>
  );
}
