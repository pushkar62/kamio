class SeededRandom {
  private seed: number;

  constructor(seed: number = 1) {
    this.seed = seed;
  }

  random() {
    const x = Math.sin(this.seed++) * 10000;
    return x - Math.floor(x);
  }
}

const rng = new SeededRandom(42);

export const generateParticles = (count: number) => {
  return Array.from({ length: count }, () => ({
    top: `${rng.random() * 100}%`,
    left: `${rng.random() * 100}%`,
    animationDelay: `${rng.random() * 3}s`,
    animationDuration: `${(rng.random() * 2 + 2)}s`,
  }));
};

export const particles = generateParticles(20);
