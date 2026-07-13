import { useState, useEffect } from 'react';

const reviews = [
  { name: 'Rohini Patil', rating: 5, text: 'Best ghar ka khana in the city! The Complete Thali is exactly like mom makes it. Order every week now! 🙏', location: 'Pune' },
  { name: 'Amit Deshmukh', rating: 5, text: 'Butter Thalipith with loni is absolutely divine! Fresh, crispy and full of flavor. Highly recommended!', location: 'Nashik' },
  { name: 'Priya Kulkarni', rating: 5, text: 'Monthly mess subscription is amazing value. Dal Khichadi every evening feels like home cooking.', location: 'Pune' },
  { name: 'Sanjay Jadhav', rating: 5, text: 'Ordered for our office lunch. Everyone loved the Thali! Quick delivery and very professional service.', location: 'Pune' },
  { name: 'Meena Shinde', rating: 5, text: 'Puran Poli during festivals is a must-order! Authentic taste, exactly the way my grandmother used to make.', location: 'Solapur' },
  { name: 'Ravi Wagh', rating: 4, text: 'Kande Poha is perfect morning breakfast. Fresh, light and absolutely delicious with chai!', location: 'Pune' },
];

const trustBadges = [
  { icon: '🌿', label: '100% Pure Veg' },
  { icon: '🏠', label: 'Home Cooked' },
  { icon: '🔥', label: 'Made Fresh Daily' },
  { icon: '🛵', label: 'Fast Delivery' },
  { icon: '⭐', label: '4.9 Rating' },
];

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-yellow-400 text-base">★</span>
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % reviews.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 px-4 sm:px-8 max-w-6xl mx-auto">
      {/* Solid background wrapper for full visibility */}
      <div className="rounded-3xl p-8 sm:p-12" style={{ background: 'rgba(18, 10, 4, 0.88)', boxShadow: '0 8px 60px rgba(0,0,0,0.5)', border: '1px solid rgba(255,153,51,0.2)' }}>
        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {trustBadges.map((badge) => (
            <div
              key={badge.label}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm shadow-lg"
              style={{ background: 'rgba(255,153,51,0.18)', color: '#ff9933', border: '1px solid rgba(255,153,51,0.4)' }}
            >
              <span className="text-lg">{badge.icon}</span>
              {badge.label}
            </div>
          ))}
        </div>

        {/* Section Title */}
        <div className="text-center mb-10">
          <span className="text-xs uppercase tracking-widest text-[#ff9933] font-bold mb-2 block">What Our Customers Say</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Loved by Families 💛
          </h2>
        </div>

        {/* Review Carousel */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {reviews.map((review, idx) => (
              <div key={idx} className="min-w-full px-2 sm:px-6">
                <div
                  className="max-w-2xl mx-auto rounded-3xl p-8 shadow-xl text-center"
                  style={{ background: 'rgba(255,153,51,0.12)', border: '1px solid rgba(255,153,51,0.3)' }}
                >
                  <div className="flex justify-center mb-3">
                    <StarRating count={review.rating} />
                  </div>
                  <p className="text-lg sm:text-xl italic mb-6 leading-relaxed text-white">
                    "{review.text}"
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-lg shadow"
                      style={{ background: '#ff9933' }}
                    >
                      {review.name[0]}
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-sm text-white">{review.name}</p>
                      <p className="text-xs text-white/70">{review.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === current ? 'bg-[#ff9933] scale-125' : 'bg-white/40'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
