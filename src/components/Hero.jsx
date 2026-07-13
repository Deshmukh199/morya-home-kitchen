export default function Hero() {
  return (
    <section className="relative h-[600px] flex items-center justify-center text-center px-margin-mobile overflow-hidden">
      <img
        alt="Traditional Maharashtrian Meal"
        className="absolute inset-0 w-full h-full object-cover"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUpENhA66WD3kxfsA3eMMW-rxAijLPy9IXy6eWKliTYXR1xIbJRbVAiB85oHJacwbxuTH5GWQZU3RlJOaOCZR-PAxY5nH8P18-cYfNYG0KRBSkSTjGMz0ZSAY1-iV6338hPry77C5dOJ13ZGtrcJ9i8mlrCKoqKCcM8CRJD91CXWo6RRJvn0TZx356tdqF0SwhQRZ_Dcg1whlcOQpR-S__VRWe1bIkzYOQQ47SRoGQm8f1PC6IMCNpL0k-LN272GJtks5DqkwyASZl"
      />
      <div className="absolute inset-0 hero-gradient" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 animate-fade-slide-up">
        <h1 className="font-display text-display-lg text-surface-container-lowest mb-stack-sm md:text-6xl">
          Morya Home Business
        </h1>
        <p className="font-headline-lg text-headline-lg text-surface-container-low opacity-90 mb-stack-lg">
          Authentic Home-Cooked Maharashtrian Meals
        </p>
        <div className="flex flex-col md:flex-row gap-gutter justify-center">
          <a
            className="bg-primary-container text-on-primary-container px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform"
            href="#menu"
          >
            View Today's Menu
          </a>
          <a
            className="bg-white/10 backdrop-blur-md text-white border-2 border-white/30 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all"
            href="tel:7066961930"
          >
            Call to Order
          </a>
        </div>
      </div>
    </section>
  );
}
