import { particles } from '@/utils/particleGenerator';

export default function HeroSection() {
  return (
    <section className="relative bg-black">
      {/* ...existing code... */}
      <div className="absolute bottom-40 right-1/3 w-5 h-5 bg-white/15 rounded-full animate-ping"></div>
      {particles.map((particle, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white/30 rounded-full animate-pulse"
          style={{
            top: particle.top,
            left: particle.left,
            animationDelay: particle.animationDelay,
            animationDuration: particle.animationDuration,
          }}
        />
      ))}
      {/* ...existing code... */}
    </section>
  );
}