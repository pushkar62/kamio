// Simple seeded random number generator
function seededRandom(seed: number) {
  let currentSeed = seed;
  return function() {
    currentSeed = (currentSeed * 9301 + 49297) % 233280;
    return currentSeed / 233280;
  };
}

const SEED = 42; // Fixed seed for consistent results
const random = seededRandom(SEED);

const generateParticles = (count: number) => {
  return Array.from({ length: count }, () => ({
    top: `${(random() * 100).toFixed(8)}%`,
    left: `${(random() * 100).toFixed(8)}%`,
    animationDelay: `${(random() * 3).toFixed(8)}s`,
    animationDuration: `${(random() * 2 + 2).toFixed(8)}s`,
  }));
};

export const particles = generateParticles(20);
