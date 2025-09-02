"use client";

import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative bg-black">
      {/* ...existing code... */}
      <div className="absolute bottom-40 right-1/3 w-5 h-5 bg-white/15 rounded-full animate-ping"></div>
      {mounted && (
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black" />
        </div>
      )}
      {/* ...existing code... */}
    </section>
  );
}