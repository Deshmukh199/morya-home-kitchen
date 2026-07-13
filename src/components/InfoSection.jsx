export default function InfoSection({ rules }) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 items-stretch mb-8 sm:mb-12 md:mb-16 lg:mb-20 animate-on-scroll px-4 sm:px-6 md:px-8">
      <div className="bg-gradient-to-br from-secondary/90 to-primary/95 backdrop-blur-md border border-white/10 p-4 sm:p-6 md:p-8 lg:p-10 rounded-lg sm:rounded-2xl lg:rounded-3xl flex flex-col justify-center relative overflow-hidden meal-card">
        <span className="material-symbols-outlined text-5xl sm:text-6xl opacity-20 absolute -right-4 -bottom-4" style={{ fontVariationSettings: "'wght' 200" }}>
          restaurant
        </span>
        <h3 className="font-headline-lg text-lg sm:text-2xl md:text-3xl lg:text-4xl mb-3 sm:mb-4 md:mb-6 font-bold">Bulk Orders</h3>
        <p className="text-base sm:text-lg md:text-xl mb-4 sm:mb-6 opacity-90">We accept orders for 25 to 30 people.</p>
        <div className="flex items-center gap-2 sm:gap-3 bg-white/10 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-white/20">
          <span className="material-symbols-outlined text-primary-container text-lg">local_shipping</span>
          <p className="font-bold text-sm sm:text-base">Delivery charges apply</p>
        </div>
      </div>
      <div className="glass-card p-4 sm:p-6 md:p-8 lg:p-10 rounded-lg sm:rounded-2xl lg:rounded-3xl animate-on-scroll">
        <h3 className="font-headline-lg text-lg sm:text-2xl md:text-3xl lg:text-4xl mb-3 sm:mb-4 md:mb-6 font-bold drop-shadow" style={{ color: '#fff8f0' }}>Order Rules</h3>
        <div className="space-y-3 sm:space-y-4 md:space-y-6">
          {rules.map(rule => (
            <div key={rule.step} className="flex gap-3 sm:gap-4">
              <div className="w-8 sm:w-10 h-8 sm:h-10 rounded-full flex items-center justify-center shrink-0 font-bold text-sm sm:text-base" style={{ background: 'rgba(255,153,51,0.2)', color: '#ff9933' }}>
                {rule.step}
              </div>
              <p className="font-body-lg text-xs sm:text-sm md:text-base" style={{ color: '#f5decb' }}>{rule.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 sm:mt-8 md:mt-10 p-3 sm:p-4 glass-card-container rounded-lg sm:rounded-2xl flex items-center gap-2 sm:gap-4">
          <img
            alt="UPI"
            className="h-6 sm:h-7 md:h-8 brightness-200"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6Q3op10JvD7QBig7u6zxeCKle26V4m4C_CaLinSNeXYgvVDdKnYMAuEuQKNbZlNBJpX2fEslDhm-V-KfQb9fYlKCEoW-Kx0HWAGr1npG0dyQX8VYkHBskFc7QZOPW9cLVPOpy_i49VJ6vr2ftBAI_sDePM5NhJQ8qixkcToq9FFak83ehKEW1JamYbRwxyPhMcXYSREDkAV43X-tt7Vud1zw26s-BVBKjXBow5nB7xUAioY-1tK8uekTMKPshZ242KAjYABsH2uMD"
          />
          <p className="font-label-sm text-xs sm:text-xs md:text-sm uppercase font-semibold" style={{ color: '#f5decb' }}>Google Pay &amp; Phone Pe accepted</p>
        </div>
      </div>
    </section>
  );
}
