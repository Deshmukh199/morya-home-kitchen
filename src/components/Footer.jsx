export default function Footer() {
  return (
    <footer className="relative bg-[#1f1610]/80 backdrop-blur-xl border-t border-[#ff8800]/25 text-[#f7e8db] py-12 px-4 sm:px-6 md:px-8 mt-16 sm:mt-20 md:mt-24 w-full z-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        {/* Column 1: Brand & Badges */}
        <div className="space-y-4 text-center md:text-left flex flex-col items-center md:items-start">
          <h3 className="font-display text-xl sm:text-2xl text-[#ff8800] font-bold tracking-wide">
            Morya Home Business
          </h3>
          <p className="text-xs sm:text-sm text-[#e4ceb9] leading-relaxed max-w-sm">
            Experience the rich, authentic, and hygienic taste of traditional home-cooked Maharashtrian vegetarian meals, prepared fresh daily.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 pt-2 select-none">
            <span className="inline-flex items-center gap-1.5 bg-green-950/45 text-green-400 border border-green-700/35 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              🌱 100% Pure Veg
            </span>
            <span className="inline-flex items-center gap-1.5 bg-amber-950/45 text-[#ffb84d] border border-amber-800/35 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              🍳 FSSAI Approved
            </span>
          </div>
        </div>

        {/* Column 2: Quick Rules & Contact */}
        <div className="space-y-4 text-center md:text-left">
          <h4 className="text-sm uppercase tracking-widest text-[#ff8800] font-bold">
            Kitchen Timing &amp; Ordering
          </h4>
          <ul className="text-xs sm:text-sm text-[#e4ceb9] space-y-2">
            <li className="flex items-center justify-center md:justify-start gap-2">
              <span className="material-symbols-outlined text-sm text-[#ff8800]">schedule</span>
              <span>Open Daily: 8:00 AM - 10:00 PM</span>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2">
              <span className="material-symbols-outlined text-sm text-[#ff8800]">info</span>
              <span>Notify 1 day in advance for bulk catering orders</span>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2">
              <span className="material-symbols-outlined text-sm text-[#ff8800]">phone_in_talk</span>
              <a href="tel:7066961930" className="hover:text-white transition-colors">
                +91 7066961930
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Quick Navigation Links */}
        <div className="space-y-4 text-center md:text-left">
          <h4 className="text-sm uppercase tracking-widest text-[#ff8800] font-bold">
            Quick Links
          </h4>
          <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
            <a href="/" className="text-[#e4ceb9] hover:text-[#ff8800] transition-colors">
              Home
            </a>
            <a href="/menu" className="text-[#e4ceb9] hover:text-[#ff8800] transition-colors">
              Explore Menu
            </a>
            <a href="/menu#breakfast" className="text-[#e4ceb9] hover:text-[#ff8800] transition-colors">
              Breakfast Specials
            </a>
            <a href="/order" className="text-[#e4ceb9] hover:text-[#ff8800] transition-colors">
              Order Rules
            </a>
            <a href="tel:7066961930" className="text-[#e4ceb9] hover:text-[#ff8800] transition-colors">
              Call Us
            </a>
            <a 
              href={`https://wa.me/917066961930?text=${encodeURIComponent('*New Inquiry 🍽️*\nHi *Morya Home Business*! 🪔\n\nI was exploring your website and I\'m interested in placing an order. Could you please share:\n✅ Today\'s menu details\n✅ Delivery availability\n\nLooking forward to it! 😋')}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#e4ceb9] hover:text-[#25D366] transition-colors flex items-center gap-1"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Copyright footer bar */}
      <div className="max-w-6xl mx-auto border-t border-[#e4ceb9]/10 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-[#b89f89] gap-4">
        <p>© 2026 Morya Home Business. All Rights Reserved.</p>
        <p className="flex items-center gap-1">
          Made with <span className="text-red-500">❤️</span> for Traditional Maharashtrian Hospitality.
        </p>
      </div>
    </footer>
  );
}
