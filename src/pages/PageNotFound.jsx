import { Link } from 'react-router-dom';

export default function PageNotFound() {
  return (
    <div className="min-h-screen font-body flex items-center justify-center px-8 py-section-padding">
      <div className="max-w-xl text-center glass-card rounded-3xl shadow-2xl p-12">
        <h1 className="font-headline-lg text-headline-lg mb-4">Page not found</h1>
        <p className="font-body-lg mb-8" style={{ color: '#f5decb' }}>We could not find the page you were looking for. Return to the menu to explore tasty options.</p>
        <Link to="/menu" className="inline-flex px-6 py-4 rounded-full font-bold transition-all hover:scale-105" style={{ background: '#ff9933', color: '#1f1200' }}>
          Go to Menu
        </Link>
      </div>
    </div>
  );
}
