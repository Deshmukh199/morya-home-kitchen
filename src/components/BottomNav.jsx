import { Link } from 'react-router-dom';

export default function BottomNav() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md shadow-lg py-2 px-3 flex justify-around items-center z-50 border-t border-outline-variant/10">
      <Link className="flex flex-col items-center text-primary font-bold" to="/">
        <span className="material-symbols-outlined text-lg sm:text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
          home
        </span>
        <span className="text-[9px] sm:text-[10px] mt-1">Home</span>
      </Link>
      <Link className="flex flex-col items-center text-on-surface-variant" to="/menu">
        <span className="material-symbols-outlined text-lg sm:text-xl">restaurant_menu</span>
        <span className="text-[9px] sm:text-[10px] mt-1">Menu</span>
      </Link>
      <Link className="flex flex-col items-center text-on-surface-variant" to="/menu#breakfast">
        <span className="material-symbols-outlined text-lg sm:text-xl">bakery_dining</span>
        <span className="text-[9px] sm:text-[10px] mt-1">Breakfast</span>
      </Link>
      <a className="flex flex-col items-center text-on-surface-variant" href="tel:7066961930">
        <span className="material-symbols-outlined text-lg sm:text-xl">call</span>
        <span className="text-[9px] sm:text-[10px] mt-1">Call</span>
      </a>
    </div>
  );
}
