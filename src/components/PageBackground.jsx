import { useLocation } from 'react-router-dom';

// Professional background images for each page/route
const PAGE_BACKGROUNDS = {
  '/': {
    // Home - warm Indian spices flatlay, overhead shot
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1920&q=80',
    overlay: 'linear-gradient(180deg, rgba(30,27,24,0.3) 0%, rgba(255,248,245,0.15) 25%, rgba(255,248,245,0.25) 50%, rgba(255,248,245,0.3) 100%)',
  },
  '/menu': {
    // Menu - premium vegetarian catering table setup
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1920&q=80',
    overlay: 'linear-gradient(180deg, rgba(30,27,24,0.32) 0%, rgba(255,248,245,0.22) 20%, rgba(255,248,245,0.32) 50%, rgba(255,248,245,0.4) 100%)',
  },
  '/product': {
    // Product detail - elegant food close-up on wooden board
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1920&q=80',
    overlay: 'linear-gradient(180deg, rgba(30,27,24,0.35) 0%, rgba(255,248,245,0.15) 22%, rgba(255,248,245,0.25) 50%, rgba(255,248,245,0.3) 100%)',
  },
  '/cart': {
    // Cart/Checkout - stunning vegetarian Indian food feast flatlay
    image: '/cart_bg.png',
    overlay: 'linear-gradient(180deg, rgba(20,12,4,0.5) 0%, rgba(255,248,240,0.08) 20%, rgba(255,248,240,0.12) 55%, rgba(20,12,4,0.55) 100%)',
  },
  '/track': {
    // Track Order - Indian home kitchen with fresh vegetables & spices
    image: '/track_bg.png',
    overlay: 'linear-gradient(180deg, rgba(18,11,6,0.52) 0%, rgba(255,248,240,0.08) 22%, rgba(255,248,240,0.1) 55%, rgba(18,11,6,0.58) 100%)',
  },
  '/order': {
    // Order/Payment - warm kitchen ambiance
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1920&q=80',
    overlay: 'linear-gradient(180deg, rgba(30,27,24,0.4) 0%, rgba(255,248,245,0.15) 22%, rgba(255,248,245,0.25) 50%, rgba(255,248,245,0.3) 100%)',
  },
  '/404': {
    // 404 - abstract spices pattern
    image: 'https://images.unsplash.com/photo-1515003197209-404f0044ed39?auto=format&fit=crop&w=1920&q=80',
    overlay: 'linear-gradient(180deg, rgba(30,27,24,0.3) 0%, rgba(255,248,245,0.15) 30%, rgba(255,248,245,0.25) 60%, rgba(255,248,245,0.3) 100%)',
  },
};

function getBackgroundForPath(pathname) {
  // Exact match first
  if (PAGE_BACKGROUNDS[pathname]) return PAGE_BACKGROUNDS[pathname];
  // Prefix match for dynamic routes (e.g., /product/xyz)
  if (pathname.startsWith('/product')) return PAGE_BACKGROUNDS['/product'];
  if (pathname.startsWith('/cart')) return PAGE_BACKGROUNDS['/cart'];
  if (pathname.startsWith('/track')) return PAGE_BACKGROUNDS['/track'];
  if (pathname.startsWith('/order')) return PAGE_BACKGROUNDS['/order'];
  // Fallback (404 or unknown)
  return PAGE_BACKGROUNDS['/404'];
}

export default function PageBackground() {
  const location = useLocation();
  const bg = getBackgroundForPath(location.pathname);

  return (
    <div className="fixed inset-0" style={{ zIndex: 0 }}>
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-700"
        style={{
          backgroundImage: `url("${bg.image}")`,
          backgroundAttachment: 'fixed',
        }}
      />
      {/* Gradient overlay for readability */}
      <div
        className="absolute inset-0"
        style={{ background: bg.overlay }}
      />
      {/* Subtle animated accent elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Warm glow top-left */}
        <div
          className="absolute -top-20 -left-20 w-[500px] h-[500px] rounded-full opacity-30 animate-3d-float"
          style={{
            background: 'radial-gradient(circle, rgba(255,153,51,0.15) 0%, transparent 70%)',
          }}
        />
        {/* Warm glow bottom-right */}
        <div
          className="absolute -bottom-20 -right-20 w-[400px] h-[400px] rounded-full opacity-25 animate-3d-float"
          style={{
            background: 'radial-gradient(circle, rgba(178,43,29,0.1) 0%, transparent 70%)',
            animationDelay: '2s',
            animationDirection: 'reverse',
          }}
        />
        {/* Subtle center glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 animate-3d-pulse"
          style={{
            background: 'radial-gradient(circle, rgba(255,220,194,0.12) 0%, transparent 60%)',
          }}
        />
      </div>
    </div>
  );
}
