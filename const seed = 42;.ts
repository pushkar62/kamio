const seed = 42;
let state = seed;

// Seeded random number generator
const seededRandom = () => {
  state = (state * 16807) % 2147483647;
  return (state - 1) / 2147483646;
};

type Particle = {
  top: string;
  left: string;
  animationDelay: string;
  animationDuration: string;
};

const generateParticles = (count: number): Particle[] => {
  return Array.from({ length: count }, () => ({
    top: `${seededRandom() * 100}%`,
    left: `${seededRandom() * 100}%`,
    animationDelay: `${seededRandom() * 3}s`,
    animationDuration: `${2 + seededRandom() * 2}s`,
  }));
};

export const particles = generateParticles(20);
