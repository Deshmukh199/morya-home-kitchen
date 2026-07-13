import { useState, useContext } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'About', to: '/#about' }
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount } = useContext(CartContext);

  return (
    <header className="w-full sticky top-0 backdrop-blur-xl border-b border-[#ff9933]/20 shadow-lg z-50" style={{ background: 'rgba(18, 12, 7, 0.88)' }}>
      <nav className="flex justify-between items-center px-4 sm:px-6 md:px-8 py-3 sm:py-4 max-w-6xl mx-auto">
        <Link to="/" className="flex items-center gap-3 font-display text-lg sm:text-xl md:text-2xl font-bold whitespace-nowrap" style={{ color: '#ff9933' }}>
          <img src="/logo.png" alt="Morya Home Kitchen Logo" className="h-10 w-10 sm:h-12 sm:w-12 object-contain rounded-full shadow-lg border-2 border-[#ff9933]/30" />
          Morya
        </Link>

        <div className="hidden md:flex gap-4 md:gap-6 items-center">
          {navLinks.map(link => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                `font-body text-sm md:text-base transition-colors font-semibold ${isActive
                  ? 'text-[#ff9933]'
                  : 'text-[#f5decb] hover:text-[#ff9933]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            className="flex items-center gap-2 bg-[#ff9933] text-[#1f1200] px-4 md:px-6 py-2 md:py-2.5 rounded-lg font-bold text-sm md:text-base hover:bg-[#ffb84d] transition-all shadow-md"
            to="/cart"
          >
            <span className="material-symbols-outlined text-[20px]">shopping_cart</span>
            Cart {cartCount > 0 && `(${cartCount})`}
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Link
            className="flex items-center gap-1 bg-[#ff9933] text-[#1f1200] px-3 py-1.5 rounded-lg font-bold text-sm transition-all shadow-md"
            to="/cart"
          >
            <span className="material-symbols-outlined text-[18px]">shopping_cart</span>
            {cartCount > 0 && cartCount}
          </Link>
          <button
            className="md:hidden p-2"
            style={{ color: '#ff9933' }}
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileOpen(open => !open)}
          >
            <span className="material-symbols-outlined text-2xl">menu</span>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#ff9933]/20" style={{ background: 'rgba(18, 12, 7, 0.97)' }}>
          <div className="flex flex-col px-4 py-3 gap-2">
            {navLinks.map(link => (
              <Link
                key={link.label}
                to={link.to}
                className="font-body text-sm font-semibold text-[#f5decb] hover:text-[#ff9933] transition-colors py-2 px-2"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#ff9933] text-[#1f1200] px-4 py-3 font-bold transition-all text-sm mt-2 hover:bg-[#ffb84d]"
              to="/cart"
              onClick={() => setMobileOpen(false)}
            >
              <span className="material-symbols-outlined text-[20px]">shopping_cart</span>
              View Cart {cartCount > 0 && `(${cartCount} items)`}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
